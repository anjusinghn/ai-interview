"use client"

import { useSyncExternalStore, useCallback } from "react"

export type Profile = {
  companyName?: string
  fullName?: string
  email?: string
  phone?: string
  logoUrl?: string
}

export type Assistant = {
  companyUrl?: string
  bio?: string
  intent?: string
  success?: string
  agenda?: string[]
}

export type KBPage = { title: string; url: string; content: string }

type AppState = {
  profile: Profile
  assistant: Assistant
  testCallDone: boolean
  kb: { pages: KBPage[]; lastFetched: string | null }
}

type AppActions = {
  setProfile: (p: Profile) => void
  setAssistant: (a: Partial<Assistant>) => void
  setTestCallDone: (v: boolean) => void
  setKBPages: (pages: KBPage[]) => void
  setKBLastFetched: (iso: string | null) => void
  resetAll: () => void
}

const defaultState: AppState = {
  profile: {},
  assistant: {},
  testCallDone: false,
  kb: { pages: [], lastFetched: null },
}

let state: AppState = { ...defaultState }
const listeners = new Set<() => void>()

function notify() {
  for (const l of listeners) l()
}

