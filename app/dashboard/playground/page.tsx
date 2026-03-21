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
            <h2 className="text-xl font-light mb-2 flex items-center gap-2">
              <IconFlask className="w-5 h-5 opacity-90" />
              Playground
            </h2>
            <p className="text-white/80 text-sm">Speak exactly like your client would in the meeting, and watch the AI respond.</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs px-2 py-1 rounded border border-white/15 bg-white/5 text-white/80">Loaded: {loadedCount} page{loadedCount === 1 ? '' : 's'}</span>
            <Link href="/dashboard/control" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/15 bg-white/5 text-white/90 hover:bg-white/10 text-xs">
              <IconAdjustments className="w-4 h-4" /> Control Panel
            </Link>
            <Link href="/dashboard/documents" className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/15 bg-white/5 text-white/90 hover:bg-white/10 text-xs">
              <IconFileText className="w-4 h-4" /> Docs
            </Link>
          </div>
        </div>
      </div>

      {/* Prompt merged into selection card; big Load button appears after selection */}

      {/* Knowledge source picker: side-by-side with collapsible lists */}
      <div className={"glass-card bg-[#00172B]/60 border border-white/20 rounded-2xl p-6 shadow-2xl relative " + (indexing ? " blur-sm pointer-events-none select-none" : "") }>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* KB Column */}
          <div className="border border-white/10 rounded-xl bg-white/[0.03]">
            <div
              role="button"
              tabIndex={0}
              className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.06] rounded-xl"
              onClick={() => setOverlay('kb')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOverlay('kb') }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <IconChevronDown className="w-4 h-4 text-white/70" />
                <span className="text-white/90 font-medium truncate">Knowledge Base Pages</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-white/70">{Array.from(selKB).length} / {kbPages.length} selected</span>
                <div className="flex items-center gap-2 text-xs">
                  <button onClick={(e) => { e.stopPropagation(); selectAllKB() }} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:bg-white/10">Select all</button>
                  <button onClick={(e) => { e.stopPropagation(); clearKB() }} className="px-2 py-1 rounded border border-white/20 text-white/70 hover:bg-white/10">Clear</button>
                </div>
              </div>
            </div>
            {(indexing || indexMsg) && (
              <div className="px-4 pb-3 -mt-1 text-xs text-white/70 flex items-center gap-2">
                {indexing && <span className="inline-block w-3 h-3 rounded-full border-2 border-white/60 border-t-transparent animate-spin" />}
                <span>{indexMsg || (indexing ? 'Loading…' : '')}</span>
              </div>
            )}
          </div>

          {/* Docs Column */}
          <div className="border border-white/10 rounded-xl bg-white/[0.03]">
            <div
              role="button"
              tabIndex={0}
              className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.06] rounded-xl"
              onClick={() => setOverlay('docs')}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOverlay('docs') }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <IconChevronDown className="w-4 h-4 text-white/70" />
                <span className="text-white/90 font-medium truncate">Uploaded Documents</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-white/70">{Array.from(selDocs).length} / {docs.length} selected</span>
                <div className="flex items-center gap-2 text-xs">
                  <button onClick={(e) => { e.stopPropagation(); selectAllDocs() }} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:bg-white/10">Select all</button>
                  <button onClick={(e) => { e.stopPropagation(); clearDocs() }} className="px-2 py-1 rounded border border-white/20 text-white/70 hover:bg-white/10">Clear</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Big Load/Unload actions inside selection card */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-xs text-white/70">
            {Array.from(selKB).length > 0 ? `${Array.from(selKB).length} page${Array.from(selKB).length === 1 ? '' : 's'} selected` : 'Select pages to enable Load'}
          </div>
          <div className="flex items-center gap-2">
            {loadedCount > 0 && (
              <button
                onClick={unloadSelected}
                disabled={indexing}
                className={[
                  "relative inline-flex items-center justify-center px-3.5 py-2 text-xs font-semibold tracking-wide rounded-lg transition-all overflow-hidden border",
                  "bg-[linear-gradient(135deg,rgba(64,9,35,0.95),rgba(109,14,64,0.95))]",
                  "border-rose-200/20 text-white",
                  "hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(82,13,48,0.95),rgba(136,21,86,0.95))]",
                  "disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0",
                ].join(" ")}
              >
                {indexing ? 'Unloading…' : 'Unload'}
              </button>
            )}
            <button
              onClick={indexSelectedKB}
              disabled={indexing || Array.from(selKB).length === 0}
              className={[
                "relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-wide rounded-xl transition-all overflow-hidden border",
                "bg-[linear-gradient(135deg,rgba(9,35,64,0.95),rgba(14,64,109,0.95))]",
                "border-cyan-200/20 text-white",
                "shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_32px_rgba(125,211,252,0.45)]",
                "hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(13,48,82,0.95),rgba(21,86,136,0.95))]",
                "disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0",
              ].join(" ")}
            >
              {indexing ? (
                <span className="inline-flex items-center gap-2"><span className="inline-block w-4 h-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" /> Loading…</span>
              ) : (
                <span>Load</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Chat UI */}
      <div className={`${lexend.className} bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl grid grid-rows-[minmax(140px,1fr)_auto] max-h-[65vh] md:max-h-[70vh] overflow-hidden ${indexing ? " blur-sm pointer-events-none select-none" : ""}`}>
        <div className="overflow-auto p-4 space-y-3 text-sm">
          {messages.length === 0 && (
            <div className="text-white/60 text-xs text-center">{canChat ? 'Ask anything' : 'Load data to start chatting.'}</div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`${m.role === 'user' ? 'bg-blue-500/80 text-white' : 'bg-white/10 text-white/90'} px-3 py-2 rounded-2xl max-w-[75%] whitespace-pre-wrap`}>{m.content}</div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/10 text-white/80 px-3 py-2 rounded-2xl">Thinking…</div>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className="p-3 border-t border-white/10 flex flex-col gap-2">
          {error && <div className="text-red-300 text-xs px-1">{error}</div>}
          <div className="flex items-center justify-end">
            <button
              onClick={clearChat}
              disabled={messages.length === 0 && !input}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                messages.length || input
                  ? "border-white/20 text-white/70 hover:bg-white/10"
                  : "border-white/10 text-white/40 cursor-not-allowed"
              }`}
            >
              Clear chat
            </button>
          </div>
          <div className="flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={canChat ? "Type a message…" : "Load data to start chatting"}
            disabled={!canChat}
            className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white/40 disabled:cursor-not-allowed disabled:opacity-60"
          />
          <button
            onClick={send}
            disabled={!canChat || loading || !input.trim()}
            className={`px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
              canChat && input.trim() && !loading ? "bg-white/20 text-white border-white/30 hover:bg-white/30" : "bg-white/10 text-white/70 border-white/20 cursor-not-allowed"
            }`}
          >
            Send
          </button>
          </div>
        </div>
      </div>
    </div>
    {(overlay || indexing) && createPortal(
      <div
        className={["fixed inset-0 z-50 flex items-start justify-center pt-[10vh] bg-black/40 backdrop-blur-sm", jakarta.className].join(" ")}
        onClick={() => { if (!indexing) setOverlay(null) }}
      >
        {indexing ? (
          <div className="flex flex-col items-center gap-3 text-white/90">
            <span className="inline-block w-6 h-6 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
            <div className="text-sm">Processing data — please wait…</div>
          </div>
            ) : (
              <div
                className="w-[92vw] max-w-3xl max-h-[70vh] overflow-hidden rounded-2xl border border-white/20 bg-[#00172B]/95 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-white/90 font-medium truncate">{overlay === 'kb' ? 'Knowledge Base Pages' : 'Uploaded Documents'}</span>
              <span className="text-xs text-white/60">
                {overlay === 'kb' ? `${Array.from(selKB).length} / ${kbPages.length}` : `${Array.from(selDocs).length} / ${docs.length}`} selected
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              {overlay === 'kb' ? (
                <>
                  <button onClick={selectAllKB} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:bg-white/10">Select all</button>
                  <button onClick={clearKB} className="px-2 py-1 rounded border border-white/20 text-white/70 hover:bg-white/10">Clear</button>
                </>
              ) : (
                <>
                  <button onClick={selectAllDocs} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:bg-white/10">Select all</button>
                  <button onClick={clearDocs} className="px-2 py-1 rounded border border-white/20 text-white/70 hover:bg-white/10">Clear</button>
                </>
              )}
              <button onClick={() => setOverlay(null)} className="px-2 py-1 rounded border border-white/20 text-white/80 hover:bg-white/10">Close</button>
            </div>
          </div>
          <div className="p-4 max-h-[60vh] overflow-auto space-y-2">
            {overlay === 'kb' ? (
              kbPages.length === 0 ? (
                <p className="text-white/60 text-sm">No pages yet. Add some in <a className="underline" href="/dashboard/knowledge">Knowledge Base</a>.</p>
              ) : (
                kbPages.map((p) => (
                  <label key={p.url} className="flex items-start gap-3 text-sm text-white/85 cursor-pointer">
                    <input type="checkbox" checked={selKB.has(p.url)} onChange={() => toggleKB(p.url)} className="mt-1 rounded border-white/20 bg-[#00172B]/50" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{p.title || p.url}</span>
                      <span className="block truncate text-[11px] text-white/60">{p.url}</span>
                    </span>
                  </label>
                ))
              )
            ) : (
              docs.length === 0 ? (
                <p className="text-white/60 text-sm">No documents yet. Add some in <a className="underline" href="/dashboard/documents">Documents</a>.</p>
              ) : (
                docs.map((d) => (
                  <label key={d.id} className="flex items-start gap-3 text-sm text-white/85 cursor-pointer">
                    <input type="checkbox" checked={selDocs.has(d.id)} onChange={() => toggleDoc(d.id)} className="mt-1 rounded border-white/20 bg-[#00172B]/50" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{d.title}</span>
                      {d.filename ? <span className="block truncate text-[11px] text-white/60">{d.filename}</span> : null}
                    </span>
                  </label>
                ))
              )
            )}
          </div>
          </div>
        )}
      </div>, document.body)}
    </>
  )
}
