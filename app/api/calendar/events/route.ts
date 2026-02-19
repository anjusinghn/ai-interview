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

