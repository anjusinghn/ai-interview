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
