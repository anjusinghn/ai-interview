"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { signIn } from "next-auth/react"
import {
  IconCalendarEvent,
  IconCheck,
  IconClock,
  IconPlugConnected,
  IconRefresh,
} from "@tabler/icons-react"

type Meeting = {
  id: string
  title?: string
  when: string
  source?: "manual" | "calendar"
  link?: string | null
}

type ProviderOption = {
  id: string
  label: string
  description: string
  iconSrc: string
  iconAlt: string
}

const PROVIDERS: ProviderOption[] = [
  {
    id: "google",
    label: "Google Meet Calendar",
    description: "Link your Google Calendar so we can surface upcoming Google Meet calls automatically.",
    iconSrc: "/google.svg",
    iconAlt: "Google Meet",
  },
]

function formatDate(iso: string) {
  try {
    const dt = new Date(iso)
    return dt.toLocaleString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return iso
  }
}

function providerLabel(id: string | null) {
  if (!id) return null
  const match = PROVIDERS.find((p) => p.id === id)
  return match?.label ?? id
}

export default function MeetingsPage() {
  const [provider, setProvider] = useState<string | null>(null)
  const [manualMeetings, setManualMeetings] = useState<Meeting[]>([])
  const [calendarMeetings, setCalendarMeetings] = useState<Meeting[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [connecting, setConnecting] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [calendarError, setCalendarError] = useState<string | null>(null)

  const isConnected = provider === "google"

  const loadManualMeetings = useCallback(() => {
    try {
      const raw = window.localStorage.getItem("sl_meetings")
      const parsed = raw ? (JSON.parse(raw) as Meeting[]) : []
      const sanitized = Array.isArray(parsed)
        ? parsed.map((meeting) => ({ ...meeting, source: "manual" as const }))
        : []
      setManualMeetings(sanitized)
    } catch {
      setManualMeetings([])
    }
  }, [])

