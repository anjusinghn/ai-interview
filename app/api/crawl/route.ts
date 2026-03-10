import { NextResponse } from "next/server";
import { cleanMarkdown } from "@/lib/cleanMarkdown";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type FirecrawlDoc = {
  title?: string
  url?: string
  content?: string
  markdown?: string
  text?: string
};

function coerceString(value: unknown): string | null {
  if (!value) return null
  if (typeof value === "string") {
    const trimmed = value.trim()
    return trimmed.length ? trimmed : null
  }
  if (value instanceof URL) return value.toString()
  if (Array.isArray(value)) {
    for (const item of value) {
      const str = coerceString(item)
      if (str) return str
    }
  }
  if (typeof value === "object") {
    const record = value as Record<string, unknown>
    if (record) {
      const nested = record.url || record.href || record.link
      if (nested) return coerceString(nested)
    }
  }
  return null
}

function pickFirstString(...values: unknown[]): string | null {
  for (const val of values) {
    const str = coerceString(val)
    if (str) return str
  }
  return null
}

function normalizeUrl(candidate: string | null, fallback: string): string {
  if (candidate) {
    try {
      const resolved = new URL(candidate, fallback)
      if (resolved.protocol === "http:" || resolved.protocol === "https:") {
        return resolved.toString()
      }
    } catch {}
    if (/^https?:\/\//i.test(candidate)) return candidate
  }
  try {
    const fb = new URL(fallback)
    return fb.toString()
  } catch {}
  return fallback
}

export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "Missing 'url'" }, { status: 400 });
    }

    const apiKey = process.env.FIRECRAWL_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "FIRECRAWL_API_KEY not set on server" },
        { status: 500 }
      );
    }

    // Start a v2 crawl; Firecrawl returns id and a url to poll
    // derive allowed domain from input URL
    let host: string | undefined
    try { host = new URL(url).hostname } catch {}

    const start = await fetch("https://api.firecrawl.dev/v2/crawl", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        url,
        limit: 20,
        scrapeOptions: {
          formats: ["markdown", "html"],
          proxy: "auto",
          maxAge: 600000,
          onlyMainContent: false,
        },
      }),
    })

    if (!start.ok) {
      const text = await start.text();
      return NextResponse.json(
        { error: "Firecrawl start error", status: start.status, statusText: start.statusText, detail: text },
        { status: start.status }
      );
    }

    const started: any = await start.json()
    const statusUrl: string | undefined = started?.url || (started?.id ? `https://api.firecrawl.dev/v2/crawl/${started.id}` : undefined)
    if (!statusUrl) {
      return NextResponse.json(
        { error: "Invalid Firecrawl response", detail: started },
        { status: 502 }
      )
    }

    // Poll until docs arrive or timeout, follow pagination via `next`
    const deadline = Date.now() + 90000
    const maxPages = 20
    let docs: FirecrawlDoc[] = []
    while (Date.now() < deadline) {
      const st = await fetch(statusUrl, { headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" } })
      if (!st.ok) { await new Promise(r => setTimeout(r, 1200)); continue }
      const sj: any = await st.json()
      const extractDocs = (o: any): any[] => Array.isArray(o)
        ? o
        : Array.isArray(o?.data)
          ? o.data
          : Array.isArray(o?.documents)
            ? o.documents
            : []
      const combined: any[] = extractDocs(sj)
      // Follow pagination links if present
      let nextUrl: string | undefined = sj?.next
      while (nextUrl && combined.length < maxPages && Date.now() < deadline) {
        const nx = await fetch(nextUrl, { headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" } })
        if (!nx.ok) break
        const nj: any = await nx.json()
        const more = extractDocs(nj)
        if (!more.length) break
        const room = maxPages - combined.length
        combined.push(...more.slice(0, Math.max(0, room)))
        nextUrl = nj?.next
      }
      docs = combined.slice(0, maxPages) as any
      const state = sj?.status || sj?.state || sj?.job?.status
      const completed = typeof sj?.completed === 'number' ? sj.completed : combined.length
      const total = typeof sj?.total === 'number' ? sj.total : combined.length
      const done = ["completed", "finished", "done", "failed"].includes(String(state))
      if (docs.length >= maxPages || done || completed >= total) break
      await new Promise(r => setTimeout(r, 1200))
    }

    const pages = (docs || []).map((d: any, i: number) => {
      const rawUrl = pickFirstString(
        d?.metadata?.sourceURL,
        d?.metadata?.sourceUrl,
        d?.metadata?.url,
        d?.metadata?.ogUrl,
        d?.metadata?.canonical,
        d?.metadata?.finalUrl,
        d?.url,
        d?.sourceUrl,
        d?.pageUrl,
        d?.href,
        d?.link,
        d?.metadata?.links
      )
      const pageUrl = normalizeUrl(rawUrl, url)
      const raw = pickFirstString(d?.markdown, d?.content, d?.text, d?.data?.markdown) || ""
      const content = cleanMarkdown(raw)
      const title = pickFirstString(d?.metadata?.title, d?.metadata?.ogTitle, d?.title, d?.metadata?.heading) || `Page ${i + 1}`
      return { title, url: pageUrl, content }
    })
    return NextResponse.json({ pages })
  } catch (err: any) {
    return NextResponse.json(
      { error: "Unexpected error", detail: err?.message || String(err) },
      { status: 500 }
    );
  }
}
