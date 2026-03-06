"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Lexend, Plus_Jakarta_Sans } from "next/font/google"
import Link from "next/link"
import { useAppStore, appActions } from "@/store/appStore"
import { IconFlask, IconChevronDown, IconChevronRight, IconAdjustments, IconFileText } from "@tabler/icons-react"

type KBPage = { title: string; url: string; content: string }
type Doc = { id: string; title: string; body: string; filename?: string }

type Message = { role: "user" | "assistant"; content: string }

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const lexend = Lexend({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export default function PlaygroundPage() {
  const [kbPages, setKbPages] = useState<KBPage[]>([])
  const [docs, setDocs] = useState<Doc[]>([])
  const [selKB, setSelKB] = useState<Set<string>>(new Set()) // key by url
  const [selDocs, setSelDocs] = useState<Set<string>>(new Set()) // key by id
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [indexing, setIndexing] = useState(false)
  const [indexMsg, setIndexMsg] = useState<string | null>(null)
  const [loadedCount, setLoadedCount] = useState<number>(0)
  const endRef = useRef<HTMLDivElement | null>(null)
  const [overlay, setOverlay] = useState<null | 'kb' | 'docs'>(null)
  const assistant = useAppStore(s => s.assistant)
  const fetchedProfileRef = useRef(false)
  const canChat = loadedCount > 0

  const unloadSelected = async () => {
    if (indexing) return
    const sources = Array.from(selKB).length > 0 ? Array.from(selKB) : kbPages.map(p => p.url)
    if (!sources.length) return
    setIndexing(true)
    setIndexMsg('Unloading…')
    try {
      const res = await fetch(`${backendUrl}/api/kb/unload`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sources })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data?.ok) throw new Error(data?.error || `Unload failed (${res.status})`)
      setIndexMsg(`Unloaded ${data?.deleted ?? sources.length} source${(data?.deleted ?? 0) === 1 ? '' : 's'}.`)
      setLoadedCount(0)
    } catch (e: any) {
      setIndexMsg(null)
      setError(e?.message || 'Failed to unload')
    } finally {
      setTimeout(() => { setIndexing(false); setIndexMsg(null) }, 1200)
    }
  }

  // Backend URL: allow override via env; default to local backend
  const backendUrl = useMemo(() => {
    return process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:3030"
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const k = localStorage.getItem("sl_kb_data")
      if (k) setKbPages(JSON.parse(k))
    } catch {}
    try {
      const d = localStorage.getItem("sl_docs")
      if (d) setDocs(JSON.parse(d))
    } catch {}
    // restore selections if present
    try {
      const s1 = localStorage.getItem("sl_pg_sel_kb")
      const s2 = localStorage.getItem("sl_pg_sel_docs")
      if (s1) setSelKB(new Set(JSON.parse(s1)))
      if (s2) setSelDocs(new Set(JSON.parse(s2)))
    } catch {}
  }, [])

  useEffect(() => {
    if (fetchedProfileRef.current) return
    const hasAssistant =
      Boolean(
        (assistant?.bio && assistant.bio.trim()) ||
        (assistant?.intent && assistant.intent.trim()) ||
        (assistant?.success && assistant.success.trim()) ||
        (Array.isArray(assistant?.agenda) && assistant.agenda.length),
      )
    if (hasAssistant) return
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
  }, [assistant, backendUrl])

  const indexSelectedKB = async () => {
    if (indexing) return
    const selected = kbPages.filter(p => selKB.has(p.url))
    if (!selected.length) {
      setError('Select at least one KB page to load')
      return
    }
    setIndexing(true)
    setIndexMsg(`Loading ${selected.length} page${selected.length > 1 ? 's' : ''}…`)
    try {
      const payload = { pages: selected.map(p => ({ source: p.url, title: p.title, content: p.content })) }
      const res = await fetch(`${backendUrl}/api/kb/upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data?.ok) throw new Error(data?.error || `Loading failed (${res.status})`)
      setIndexMsg(`Loaded ${selected.length} page${selected.length > 1 ? 's' : ''}.`)
      setLoadedCount(selected.length)
    } catch (e: any) {
      setIndexMsg(null)
      setError(e?.message || 'Failed to load data')
    } finally {
      setTimeout(() => { setIndexing(false); setIndexMsg(null) }, 1200)
    }
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  // Lock background scroll and close on Escape when overlay is open
  useEffect(() => {
    if (!overlay) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOverlay(null) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [overlay])

  const toggleKB = (url: string) => {
    const next = new Set(selKB)
    if (next.has(url)) next.delete(url)
    else next.add(url)
    setSelKB(next)
    try { localStorage.setItem("sl_pg_sel_kb", JSON.stringify(Array.from(next))) } catch {}
  }

  const toggleDoc = (id: string) => {
    const next = new Set(selDocs)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelDocs(next)
    try { localStorage.setItem("sl_pg_sel_docs", JSON.stringify(Array.from(next))) } catch {}
  }

  const selectAllKB = () => {
    const all = new Set(kbPages.map(p => p.url))
    setSelKB(all)
    try { localStorage.setItem("sl_pg_sel_kb", JSON.stringify(Array.from(all))) } catch {}
  }
  const clearKB = () => { setSelKB(new Set()); try { localStorage.setItem("sl_pg_sel_kb", JSON.stringify([])) } catch {} }

  const selectAllDocs = () => {
    const all = new Set(docs.map(d => d.id))
    setSelDocs(all)
    try { localStorage.setItem("sl_pg_sel_docs", JSON.stringify(Array.from(all))) } catch {}
  }
  const clearDocs = () => { setSelDocs(new Set()); try { localStorage.setItem("sl_pg_sel_docs", JSON.stringify([])) } catch {} }

  const send = async () => {
    const q = input.trim()
    if (!q || loading) return
    setError(null)
    setMessages(prev => [...prev, { role: "user", content: q }])
    setInput("")
    setLoading(true)
    try {
      const selectedKB = kbPages.filter(p => selKB.has(p.url)).map(p => ({ title: p.title, url: p.url, content: p.content }))
      const selectedDocs = docs.filter(d => selDocs.has(d.id)).map(d => ({ id: d.id, title: d.title, body: d.body, filename: d.filename }))
      const sourceFilter = selKB.size ? Array.from(selKB) : undefined
      const res = await fetch(`${backendUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          reset: messages.length === 0,
          kbPages: selectedKB,
          documents: selectedDocs,
          // guide backend to restrict retrieval to the selected KB pages
          ...(sourceFilter ? { sources: sourceFilter } : {}),
          profile: {
            companyBio: assistant?.bio || undefined,
            salesIntent: assistant?.intent || undefined,
            successCriteria: assistant?.success || undefined,
            agenda: Array.isArray(assistant?.agenda) && assistant.agenda.length ? assistant.agenda : undefined,
          },
        })
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`)
      }
      setMessages(prev => [...prev, { role: "assistant", content: data.answer }])
    } catch (e: any) {
      setError(e?.message || "Failed to chat")
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry — I couldn’t get a response right now." }])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    setError(null)
    setMessages([])
    setInput("")
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
    <div className="space-y-4">
      <div className="bg-[#00172B]/80 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
