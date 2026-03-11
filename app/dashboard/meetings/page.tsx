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
      callbackUrl: "/dashboard/meetings",
      prompt: "consent",
      access_type: "offline",
      scope:
        "openid email profile https://www.googleapis.com/auth/calendar.readonly https://www.googleapis.com/auth/calendar.events.readonly",
      include_granted_scopes: "true",
    }).finally(() => {
      setTimeout(() => setConnecting(null), 800)
    })
  }

  const refresh = () => {
    if (typeof window === "undefined") return
    fetchCalendarEvents()
  }

  if (!hydrated) return null

  return (
    <div className="space-y-4">
      <div className="bg-[#00172B]/80 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl font-light mb-1 flex items-center gap-2">
              <IconPlugConnected className="w-5 h-5 text-white/80" />
              Meetings
            </h2>
            <p className="text-white/70 text-sm">
              Connect your calendar so Saleslift can prep the AI for every prospect conversation.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/70">
            {isConnected ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-emerald-200">
                  <IconCheck className="w-3.5 h-3.5" /> Connected to {providerLabel(provider)}
                </span>
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-white/15 px-2.5 py-1.5 text-white/70 hover:bg-white/10"
                >
                  Manage access
                </a>
              </>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-white/70">
                <IconPlugConnected className="w-3.5 h-3.5" /> Not connected
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-card bg-[#00172B]/60 border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4">
          <h3 className="text-lg font-light text-white/90">Calendar connection</h3>
          <p className="text-white/70 text-sm">
            Connect Google Calendar so Saleslift can prep for every Google Meet on your calendar.
          </p>
          <div className="space-y-3">
            {PROVIDERS.map((prov) => {
              const isActive = provider === prov.id
              return (
                <button
                  key={prov.id}
                  onClick={() => connect(prov.id)}
                  disabled={connecting === prov.id}
                  className={`w-full rounded-xl border px-4 py-3 text-left transition-all ${
                    isActive
                      ? "border-emerald-400/40 bg-emerald-500/10 text-white"
                      : "border-white/15 bg-white/5 text-white/80 hover:border-white/25 hover:bg-white/10"
                  } ${connecting === prov.id ? "opacity-70 cursor-wait" : ""}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center flex-shrink-0">
                      <Image src={prov.iconSrc} alt={prov.iconAlt} width={28} height={28} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{prov.label}</span>
                        {isActive && <span className="text-[11px] text-emerald-200">Connected</span>}
                        {connecting === prov.id && <span className="text-[11px] text-white/60">Linking…</span>}
                      </div>
