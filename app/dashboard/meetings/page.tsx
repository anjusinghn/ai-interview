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

  const fetchCalendarEvents = useCallback(async () => {
    setRefreshing(true)
    setCalendarError(null)
    try {
      const response = await fetch("/api/calendar/events", {
        method: "GET",
        headers: {
          "Cache-Control": "no-store",
        },
      })

      const payload = await response.json().catch(() => null)
      const connectedProvider =
        payload && payload.connected ? (payload.provider ?? "google") : null

      if (response.status === 401 || response.status === 404) {
        setProvider(connectedProvider)
        setCalendarMeetings([])
        setCalendarError(payload?.error ?? "Please sign in again to sync your calendar.")
        return
      }

      if (response.status === 409) {
        setProvider(connectedProvider)
        setCalendarMeetings([])
        setCalendarError(
          payload?.error ??
            "Saleslift needs permission to view your Google Calendar. Click connect to grant access."
        )
        return
      }

      if (!response.ok || !payload) {
        setProvider(connectedProvider)
        setCalendarError(payload?.error ?? "Unable to sync Google Calendar right now.")
        return
      }

      const events: Meeting[] = Array.isArray(payload?.events)
        ? payload.events.map((event: any) => ({
            id: `google-${event.id}`,
            title: event.title,
            when: event.start,
            source: "calendar" as const,
            link: event.hangoutLink ?? null,
          }))
        : []

      setProvider(connectedProvider ?? payload?.provider ?? "google")
      setCalendarMeetings(events)
    } catch {
      setCalendarError("Unable to reach the calendar service. Please try again.")
    } finally {
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return

    loadManualMeetings()
    fetchCalendarEvents()
    setHydrated(true)

    const onStorage = (e: StorageEvent) => {
      if (e.key === "sl_meetings") loadManualMeetings()
    }

    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [fetchCalendarEvents, loadManualMeetings])

  const upcoming = useMemo(() => {
    const now = Date.now()
    return [...manualMeetings, ...calendarMeetings]
      .map((meeting) => ({ ...meeting, timestamp: new Date(meeting.when).getTime() }))
      .filter((meeting) => Number.isFinite(meeting.timestamp))
      .sort((a, b) => a.timestamp - b.timestamp)
      .filter((meeting) => meeting.timestamp >= now - 1000 * 60 * 60 * 12)
  }, [manualMeetings, calendarMeetings])

  const connect = (id: string) => {
    if (typeof window === "undefined") return
    setConnecting(id)
    signIn("google", {
