import { NextResponse } from "next/server"

import { getAuthSession } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

type GoogleAccount = {
  id: string
  access_token: string | null
  refresh_token: string | null
  expires_at: number | null
  scope: string | null
}

const CALENDAR_EVENTS_ENDPOINT = "https://www.googleapis.com/calendar/v3/calendars/primary/events"
const GOOGLE_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token"
const PROVIDER_ID = "google"

async function refreshAccessToken(account: GoogleAccount) {
  if (!account.refresh_token) {
    return null
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    return null
  }

  const params = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
    refresh_token: account.refresh_token,
  })

  const response = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  })

  if (!response.ok) {
    return null
  }

  const data: {
    access_token: string
    expires_in?: number
    refresh_token?: string
    scope?: string
    token_type?: string
  } = await response.json()

  const expiresAt = data.expires_in ? Math.floor(Date.now() / 1000) + data.expires_in : null

  return {
    access_token: data.access_token,
    expires_at: expiresAt,
    refresh_token: data.refresh_token ?? account.refresh_token,
    scope: data.scope ?? account.scope,
  }
}

function mapGoogleEvent(event: any) {
  if (!event) return null

  const start = event.start?.dateTime ?? event.start?.date ?? null
  if (!start) return null

  const end = event.end?.dateTime ?? event.end?.date ?? undefined

  return {
    id: String(event.id ?? ""),
    title: event.summary ?? "Untitled meeting",
    start,
    end,
    hangoutLink: event.hangoutLink ?? event.conferenceData?.entryPoints?.[0]?.uri ?? null,
  }
}

export async function GET() {
  const session = await getAuthSession()

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized", connected: false }, { status: 401 })
  }

  const account = await prisma.account.findFirst({
    where: {
      userId: session.user.id,
      provider: PROVIDER_ID,
    },
  })

  if (!account) {
    return NextResponse.json({ error: "Google account not connected", connected: false }, { status: 404 })
  }

  if (!account.access_token) {
    return NextResponse.json({
      error: "Missing Google access token",
      connected: true,
      provider: PROVIDER_ID,
      action: "reauthorize",
    }, { status: 400 })
  }

  let accessToken = account.access_token

  const params = new URLSearchParams({
    maxResults: "15",
    singleEvents: "true",
    orderBy: "startTime",
    timeMin: new Date().toISOString(),
  })

  const requestEvents = async (token: string) =>
    fetch(`${CALENDAR_EVENTS_ENDPOINT}?${params.toString()}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    })

  let eventsResponse = await requestEvents(accessToken)

  if (eventsResponse.status === 401) {
    const refreshed = await refreshAccessToken(account)
    if (!refreshed?.access_token) {
      return NextResponse.json({
        error: "Failed to refresh Google access token",
        connected: true,
        provider: PROVIDER_ID,
        action: "reauthorize",
      }, { status: 401 })
    }

    accessToken = refreshed.access_token

    await prisma.account.update({
      where: { id: account.id },
      data: {
        access_token: refreshed.access_token,
        expires_at: refreshed.expires_at,
        refresh_token: refreshed.refresh_token,
        scope: refreshed.scope,
      },
    })

    eventsResponse = await requestEvents(accessToken)
  }

  if (eventsResponse.status === 401) {
    return NextResponse.json({
      error: "Google authorization expired",
      connected: true,
      provider: PROVIDER_ID,
      action: "reauthorize",
    }, { status: 401 })
  }
  if (eventsResponse.status === 403) {
    return NextResponse.json({
      error: "Missing Google Calendar permission",
      action: "reauthorize",
      connected: true,
      provider: PROVIDER_ID,
    }, { status: 409 })
  }

  const payload = await eventsResponse.json()

  if (!eventsResponse.ok) {
    return NextResponse.json({
      error: "Failed to fetch Google Calendar events",
      details: payload?.error ?? payload,
      connected: true,
      provider: PROVIDER_ID,
    }, { status: eventsResponse.status })
  }

  const events = Array.isArray(payload?.items)
    ? payload.items
        .map(mapGoogleEvent)
        .filter((event): event is NonNullable<ReturnType<typeof mapGoogleEvent>> => Boolean(event))
    : []

  return NextResponse.json({
    provider: PROVIDER_ID,
    connected: true,
    events,
  })
}
