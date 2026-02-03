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
