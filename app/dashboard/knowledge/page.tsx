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
