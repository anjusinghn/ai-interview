"use client"

import { useEffect, useState } from "react"
import { useAppStore, appActions } from "@/store/appStore"
import { toast } from "@/hooks/use-toast"
import { renderMarkdownToHtml } from "@/lib/markdownToHtml"

type KBPage = {
  title: string
  url: string
  content: string
}

const STORAGE_DATA = "sl_kb_data"
const STORAGE_LAST_FETCHED = "sl_kb_last_fetched"
const STORAGE_SOURCE_URL = "sl_kb_source_url"

export default function KnowledgeBasePage() {
  const [inputUrl, setInputUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pages, setPages] = useState<KBPage[]>([])
  const [lastFetched, setLastFetched] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [copiedUrlFor, setCopiedUrlFor] = useState<number | null>(null)
  const [copiedContentFor, setCopiedContentFor] = useState<number | null>(null)

  const assistantUrl = useAppStore(s => s.assistant.companyUrl || "")
  const hasPages = pages.length > 0

  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const storedUrl = localStorage.getItem(STORAGE_SOURCE_URL)
      if (storedUrl) setInputUrl(storedUrl)
      else if (assistantUrl) setInputUrl(assistantUrl)
      const data = localStorage.getItem(STORAGE_DATA)
      if (data) setPages(JSON.parse(data))
      const lf = localStorage.getItem(STORAGE_LAST_FETCHED)
      if (lf) setLastFetched(lf)
    } catch {}
    setHydrated(true)
  }, [assistantUrl])

  const crawl = async () => {
    const targetUrl = inputUrl.trim()
    if (!targetUrl) return
    setInputUrl(targetUrl)
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/crawl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: 'no-store',
        body: JSON.stringify({ url: targetUrl })
      })
      const data = await res.json()
      if (!res.ok) {
        const msg = [data?.error, data?.statusText].filter(Boolean).join(": ")
        setError(msg || "Failed to crawl")
        toast({ title: "Crawl failed", description: msg || "Unable to crawl URL" })
        return
      }
      const received: KBPage[] = Array.isArray(data?.pages) ? data.pages : []
      setPages(received)
      setOpenIndex(0)
      setRefreshKey((k) => k + 1)
      appActions.setKBPages(received)
      const ts = new Date().toISOString()
      try {
        localStorage.setItem(STORAGE_DATA, JSON.stringify(received))
        localStorage.setItem(STORAGE_LAST_FETCHED, ts)
        localStorage.setItem(STORAGE_SOURCE_URL, targetUrl)
      } catch {}
      setLastFetched(ts)
      appActions.setKBLastFetched(ts)
    } catch (e: any) {
      setError(e?.message || "Unexpected error")
      toast({ title: "Error", description: e?.message || "Unexpected error" })
    } finally {
      setLoading(false)
    }
  }

  // live crawl removed per request

  async function copyToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      return true
    } catch {
      return false
    }
  }

  const saveEdits = () => {
    try { localStorage.setItem(STORAGE_DATA, JSON.stringify(pages)) } catch {}
    appActions.setKBPages(pages)
  }

  const clearKB = () => {
    const ok = typeof window !== "undefined" && window.confirm("Clear knowledge base data?")
    if (!ok) return
    setPages([])
    setInputUrl(assistantUrl || "")
    try {
      localStorage.removeItem(STORAGE_DATA)
      localStorage.removeItem(STORAGE_LAST_FETCHED)
      localStorage.removeItem(STORAGE_SOURCE_URL)
    } catch {}
  }

  if (!hydrated) return null

  function MarkdownPreview({ content }: { content: string }) {
    const html = renderMarkdownToHtml(content || '')
    return (
      <div
        className="markdown-body w-full bg-white/[0.02] border border-white/15 rounded-lg px-4 py-4 text-sm leading-relaxed overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <div className="space-y-3">
      {/* Blended compact header + controls */}
      <div className="bg-[#00172B]/85 backdrop-blur-xl border border-white/20 rounded-2xl p-3 sm:p-4 md:p-5 shadow-2xl">
        <h2 className="text-base sm:text-lg font-light mb-1">Knowledge Base</h2>
        <p className="text-white/70 text-[11px] sm:text-xs md:text-sm mb-3">Enter URL to auto‑fetch everything about your company using AI. You can edit or trim content after fetching.</p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <input
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://www.example.com"
            disabled={hasPages}
            className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md text-white placeholder-white/50 focus:outline-none focus:border-white/40 text-sm min-h-[44px] disabled:bg-white/5 disabled:text-white/60 disabled:border-white/10 disabled:cursor-not-allowed"
          />
          <div className="flex items-stretch sm:items-center gap-2">
            <button
              onClick={crawl}
              disabled={!inputUrl || loading}
              className={`px-3 py-2 rounded-md border text-xs font-semibold transition-all w-full sm:w-auto ${
                inputUrl && !loading
                  ? "bg-white/20 text-white border-white/30 hover:bg-white/30"
                  : "bg-white/10 text-white/70 border-white/20 cursor-not-allowed"
              }`}
            >
              {loading ? "Fetching…" : "Fetch"}
            </button>
            {pages.length > 0 && (
              <>
                <button onClick={saveEdits} className="px-3 py-2 rounded-md border border-white/20 bg-white/10 text-white/90 text-xs w-full sm:w-auto">
                  Save
                </button>
                <button onClick={clearKB} className="px-3 py-2 rounded-md border border-white/20 bg-white/10 text-white/90 text-xs w-full sm:w-auto">
                  Clear
                </button>
              </>
            )}
          </div>
        </div>
        {error && <p className="text-red-300 text-xs mt-2">{error}</p>}
        {loading && (
          <div className="flex items-center gap-2 text-white/80 mt-2">
            <span className="inline-block w-3 h-3 rounded-full border-2 border-white/60 border-t-transparent animate-spin" />
            <span className="text-xs">Fetching info using AI…</span>
          </div>
        )}
      </div>

      {pages.length > 0 && (
        <div key={refreshKey} className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-3 sm:p-4 md:p-5 shadow-2xl max-h-[60vh] md:max-h-[70vh] overflow-y-auto overflow-x-hidden">
          <h3 className="text-lg sm:text-xl md:text-2xl font-light tracking-tight mb-2 sm:mb-3">Crawled Content</h3>
          <div className="pr-1 space-y-3">
            {pages.map((p, idx) => (
              <div key={p.url || idx} className="border border-white/10 rounded-xl bg-white/[0.04]">
                {/* Summary row */}
                <div
                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.06] rounded-xl cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm md:text-base font-medium">{p.title || `Page ${idx + 1}`}</div>
                    <div className="truncate text-[11px] md:text-xs text-white/70">{p.url}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      className="text-xs border border-white/20 rounded px-2 py-1 bg-white/10 hover:bg-white/20"
                      onClick={(e) => {
                        e.stopPropagation()
                        setOpenIndex(openIndex === idx ? null : idx)
                      }}
                    >
                      {openIndex === idx ? 'Hide' : 'Edit'}
                    </button>
                    <button
                      className="text-xs border border-red-300/30 text-red-200 rounded px-2 py-1 bg-red-400/10 hover:bg-red-400/20"
                      onClick={(e) => {
                        e.stopPropagation()
                        const next = pages.slice()
                        next.splice(idx, 1)
                        setPages(next)
                        try { localStorage.setItem(STORAGE_DATA, JSON.stringify(next)) } catch {}
                        appActions.setKBPages(next)
                        setOpenIndex(null)
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Details (preview + editable) */}
                {openIndex === idx && (
                  <div className="px-4 pb-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <input
                        value={p.title}
                        onChange={(e) => {
                          const next = [...pages]
                          next[idx] = { ...next[idx], title: e.target.value }
                          setPages(next)
                          try { localStorage.setItem(STORAGE_DATA, JSON.stringify(next)) } catch {}
                          appActions.setKBPages(next)
                        }}
                        className="w-full bg-transparent text-xl md:text-2xl font-light tracking-tight border border-white/15 rounded px-3 py-2 focus:outline-none focus:border-white/30"
                      />
                      {/* Refetch removed per request */}
                    </div>
                    <div className="flex items-center gap-2">
                      <a href={p.url} target="_blank" rel="noreferrer" className="text-xs text-white/70 underline hover:text-white">
                        {p.url}
                      </a>
                      <button
                        className="text-[11px] border border-white/20 rounded px-2 py-1 bg-white/10 hover:bg-white/20"
                        onClick={async () => {
                          const ok = await copyToClipboard(p.url)
                          if (ok) {
                            setCopiedUrlFor(idx)
                            setTimeout(() => {
                              setCopiedUrlFor((v) => (v === idx ? null : v))
                            }, 1500)
                          }
                        }}
                        disabled={copiedUrlFor === idx}
                      >
                        {copiedUrlFor === idx ? 'Copied' : 'Copy URL'}
                      </button>
                      <button
                        className="text-[11px] border border-white/20 rounded px-2 py-1 bg-white/10 hover:bg-white/20"
                        onClick={async () => {
                          const ok = await copyToClipboard(p.content)
                          if (ok) {
                            setCopiedContentFor(idx)
                            setTimeout(() => {
                              setCopiedContentFor((v) => (v === idx ? null : v))
                            }, 1500)
                          }
                        }}
                        disabled={copiedContentFor === idx}
                      >
                        {copiedContentFor === idx ? 'Copied' : 'Copy Content'}
                      </button>
                    </div>
                    {/* Read-only preview of cleaned markdown (rendered) */}
                    <MarkdownPreview key={`${p.url}:${p.content.length}`} content={p.content} />
                    {/* Editor (optional tweak) */}
                    <textarea
                      value={p.content}
                      onChange={(e) => {
                        const val = e.target.value
                        const next = [...pages]
                        next[idx] = { ...next[idx], content: val }
                        setPages(next)
                        try { localStorage.setItem(STORAGE_DATA, JSON.stringify(next)) } catch {}
                        appActions.setKBPages(next)
                      }}
                      rows={10}
                      className="w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-sm leading-relaxed focus:outline-none focus:border-white/30 whitespace-pre-wrap"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
