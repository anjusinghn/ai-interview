"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Lexend } from "next/font/google"
import { IconPlus, IconTrash } from "@tabler/icons-react"
import { useAppStore, appActions } from "@/store/appStore"

const lexed = Lexend({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export default function ControlPanelPage() {
  const bio = useAppStore(s => s.assistant.bio || "")
  const intent = useAppStore(s => s.assistant.intent || "")
  const success = useAppStore(s => s.assistant.success || "")
  const agenda = useAppStore(s => s.assistant.agenda || [])
  const kbPages = useAppStore(s => s.kb.pages)
  const kbCount = kbPages.length
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [filling, setFilling] = useState(false)
  const [autoError, setAutoError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const fetchedProfileRef = useRef(false)

  useEffect(() => { setMounted(true) }, [])

  // Backend URL: allow override via env; default to local backend
  const backendUrl = useMemo(() => {
    return process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:3030"
  }, [])

  const save = async () => {
    if (saving) return
    setSaveError(null)
    setSaving(true)
    try {
      const sanitizedAgenda = (agenda || []).map(item => (item || "").trim()).filter(item => item.length)
      const payload = {
        companyBio: bio,
        salesIntent: intent,
        successCriteria: success,
        agenda: sanitizedAgenda,
      }
      const res = await fetch(`${backendUrl}/api/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data?.ok) {
        throw new Error((data?.error as string) || `Save failed (${res.status})`)
      }
      appActions.setAssistant({ bio, intent, success, agenda: sanitizedAgenda })
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    } catch (e: any) {
      setSaveError(e?.message || "Failed to save")
    } finally {
      setSaving(false)
    }
  }

  const kbReady = kbCount > 0
  const kbStatus = useMemo(() => {
    if (!kbReady) return "Knowledge Base incomplete"
    const suffix = kbCount === 1 ? "page" : "pages"
    return `Knowledge Base ready · ${kbCount} ${suffix}`
  }, [kbCount, kbReady])

  useEffect(() => {
    if (!mounted || fetchedProfileRef.current) return
    if (bio || intent || success || (agenda && agenda.length)) return
    fetchedProfileRef.current = true
    let cancelled = false
    const load = async () => {
      try {
        const res = await fetch(`${backendUrl}/api/profile`)
        const data = await res.json().catch(() => ({}))
        if (!cancelled && res.ok && data?.profile) {
          const profile = data.profile as any
          appActions.setAssistant({
            bio: profile.companyBio || profile.bio || "",
            intent: profile.salesIntent || profile.intent || "",
            success: profile.successCriteria || profile.success || "",
            agenda: Array.isArray(profile.agenda) ? profile.agenda : [],
          })
        }
      } catch {}
    }
    load()
    return () => {
      cancelled = true
    }
  }, [mounted, backendUrl, bio, intent, success, agenda])

  // Removed local heuristic helpers; autofill is AI-only now

  const fillFromKB = async () => {
    if (filling) return
    setFilling(true)
    try {
      // Trim payload to avoid oversize request; server will further cap
      const pages = (kbPages as any[]).slice(0, 12).map(p => ({
        title: p.title,
        url: p.url,
        content: typeof p.content === 'string' ? (p.content.length > 12000 ? p.content.slice(0, 12000) : p.content) : ''
      }))
      if (!pages || !pages.length) return
      // AI-only: generate fields from KB via backend
      try {
        const res = await fetch(`${backendUrl}/api/assistant/autofill_refined`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ kbPages: pages }),
        })
        const data = await res.json().catch(() => ({}))
        if (res.ok && data?.ok) {
          const { bio, intent, success, agenda } = data
          appActions.setAssistant({ bio, intent, success, agenda: Array.isArray(agenda) ? agenda : undefined })
          return
        }
        setAutoError((data?.error || `HTTP ${res.status}`) as string)
      } catch (e: any) {
        setAutoError(e?.message || 'Autofill failed')
      }
    } finally {
      // small delay to avoid flicker
      setTimeout(() => setFilling(false), 250)
      if (autoError) setTimeout(() => setAutoError(null), 2500)
    }
  }

  const addAgendaItem = () => {
    const next = [...agenda, ""]
    appActions.setAssistant({ agenda: next })
  }

  // Removed separate refine button; single autofill will generate + refine

  const updateAgendaItem = (index: number, value: string) => {
    const next = [...agenda]
