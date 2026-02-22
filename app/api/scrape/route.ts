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

    // Use the single-page scrape endpoint for a direct fetch
    const fcRes = await fetch("https://api.firecrawl.dev/v1/scrape", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        url,
        formats: ["markdown"],
      }),
    });

    if (!fcRes.ok) {
      const text = await fcRes.text();
      return NextResponse.json(
        { error: `Firecrawl error`, status: fcRes.status, statusText: fcRes.statusText, detail: text },
        { status: 502 }
      );
    }

    const data = await fcRes.json();
    let docs: FirecrawlDoc[] = []
    if (Array.isArray(data)) docs = data
    else if (Array.isArray(data?.documents)) docs = data.documents
    else if (Array.isArray(data?.data)) docs = data.data

    const first: any = docs[0]
    const rawUrl = pickFirstString(
      first?.metadata?.sourceURL,
      first?.metadata?.sourceUrl,
      first?.metadata?.url,
      first?.metadata?.ogUrl,
      first?.metadata?.canonical,
      first?.metadata?.finalUrl,
      first?.url,
      first?.sourceUrl,
      first?.pageUrl,
      first?.href,
      first?.link,
      first?.metadata?.links
    )
    const page = first
      ? {
          title: pickFirstString(first?.metadata?.title, first?.metadata?.ogTitle, first?.title, first?.metadata?.heading) || url,
          url: normalizeUrl(rawUrl, url),
          content: cleanMarkdown(pickFirstString(first?.markdown, first?.content, first?.text, first?.data?.markdown) || ""),
        }
      : { title: url, url, content: "" }

    return NextResponse.json({ page });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Unexpected error", detail: err?.message || String(err) },
      { status: 500 }
    );
  }
}
