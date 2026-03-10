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

function persist() {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem("sl_profile", JSON.stringify(state.profile))
    localStorage.setItem("sl_assistant", JSON.stringify(state.assistant))
    localStorage.setItem("sl_testcall_done", state.testCallDone ? "true" : "false")
    localStorage.setItem("sl_kb_data", JSON.stringify(state.kb.pages))
    if (state.kb.lastFetched)
      localStorage.setItem("sl_kb_last_fetched", state.kb.lastFetched)
  } catch {}
}

function initFromStorage() {
  if (typeof window === "undefined") return
  try {
    const p = localStorage.getItem("sl_profile")
    if (p) state.profile = JSON.parse(p)
  } catch {}
  try {
    const a = localStorage.getItem("sl_assistant")
    if (a) state.assistant = JSON.parse(a)
  } catch {}
  try {
    const t = localStorage.getItem("sl_testcall_done")
    state.testCallDone = t === "true"
  } catch {}
  try {
    const k = localStorage.getItem("sl_kb_data")
    if (k) state.kb.pages = JSON.parse(k)
    const lf = localStorage.getItem("sl_kb_last_fetched")
    state.kb.lastFetched = lf || null
  } catch {}
}

let inited = false
function ensureInit() {
  if (inited) return
  // Only initialize from storage on the client.
  if (typeof window !== "undefined") {
    initFromStorage()
    inited = true
  }
}

export const appActions: AppActions = {
  setProfile(p) {
    ensureInit()
    state = { ...state, profile: { ...state.profile, ...p } }
    persist()
    notify()
  },
  setAssistant(a) {
    ensureInit()
    const next = { ...state.assistant, ...a }
    const done = Boolean((next.bio?.trim() || next.companyUrl?.trim()) && next.intent?.trim() && next.success?.trim())
    state = { ...state, assistant: next, testCallDone: state.testCallDone || done }
    persist()
    notify()
  },
  setTestCallDone(v) {
    ensureInit()
    state = { ...state, testCallDone: v }
    persist()
    notify()
  },
  setKBPages(pages) {
    ensureInit()
    state = { ...state, kb: { ...state.kb, pages } }
    persist()
    notify()
  },
  setKBLastFetched(iso) {
    ensureInit()
    state = { ...state, kb: { ...state.kb, lastFetched: iso } }
    persist()
    notify()
  },
  resetAll() {
    state = { ...defaultState }
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("sl_profile")
        localStorage.removeItem("sl_assistant")
        localStorage.removeItem("sl_testcall_done")
        localStorage.removeItem("sl_kb_data")
        localStorage.removeItem("sl_kb_last_fetched")
      } catch {}
    }
    notify()
  },
}

export function useAppStore<T>(selector: (s: AppState) => T): T {
  ensureInit()
  const subscribe = useCallback((cb: () => void) => {
    listeners.add(cb)
    return () => listeners.delete(cb)
  }, [])
  const getSnapshot = useCallback(() => state, [])
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return selector(snapshot)
}
