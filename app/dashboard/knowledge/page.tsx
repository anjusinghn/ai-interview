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
