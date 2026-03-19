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
    next[index] = value
    appActions.setAssistant({ agenda: next })
  }

  const removeAgendaItem = (index: number) => {
    const next = agenda.filter((_, i) => i !== index)
    appActions.setAssistant({ agenda: next })
  }

  return (
    <div className="space-y-3">
      <div className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 md:p-6 shadow-2xl">
        <h2 className="text-lg md:text-xl font-light mb-1">Control Panel</h2>
        <p className="text-white/70 text-xs md:text-sm">Set Bio, Intent, and Success criteria for your AI.</p>
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] md:text-[12px] ${
            mounted ? (kbReady ? "border-emerald-300/40 bg-emerald-400/10 text-emerald-200" : "border-amber-300/40 bg-amber-400/10 text-amber-100") : "border-white/20 bg-white/10 text-white/70"
          }`}>
            <span className={`inline-block w-2 h-2 rounded-full ${mounted ? (kbReady ? "bg-emerald-300 animate-pulse" : "bg-amber-300") : "bg-white/50"}`} />
            {mounted ? kbStatus : 'Knowledge Base status…'}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!mounted || !kbReady || filling}
              onClick={fillFromKB}
              className={[
                lexed.className,
              "relative inline-flex items-center justify-center px-4 py-2 text-sm font-semibold tracking-wide rounded-xl transition-all overflow-hidden border",
              "bg-[linear-gradient(135deg,rgba(9,35,64,0.95),rgba(14,64,109,0.95))]",
              "border-cyan-200/20 text-white",
              "shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_32px_rgba(125,211,252,0.45)]",
              "hover:-translate-y-[1px] hover:bg-[linear-gradient(135deg,rgba(13,48,82,0.95),rgba(21,86,136,0.95))]",
              "disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0",
              "before:absolute before:inset-0 before:rounded-xl before:bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.35),transparent_60%)] before:opacity-0 before:transition-opacity",
              "after:absolute after:-left-1/3 after:top-1/2 after:h-[220%] after:w-[120%] after:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)] after:-translate-y-1/2 after:opacity-0 after:rotate-[20deg] after:transition-opacity",
              "hover:before:opacity-80 hover:after:opacity-70"
            ].join(" ")}
          >
            <span className="relative z-[1] flex items-center gap-1.5">
              {filling ? (
                <span className="inline-block w-3.5 h-3.5 rounded-full border-2 border-white/60 border-t-transparent animate-spin" aria-hidden />
              ) : (
                <span className="text-cyan-200 text-base" aria-hidden>✦</span>
              )}
              {filling ? 'Autofilling…' : 'Autofill using AI'}
            </span>
            </button>
          </div>
          {autoError && <span className="text-xs text-red-300">{autoError}</span>}
        </div>
      </div>

      <div className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 md:p-6 shadow-2xl space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs md:text-sm font-medium text-white/80">Company Bio</label>
            <button
              type="button"
              onClick={() => appActions.setAssistant({ bio: "" })}
              className="text-[11px] md:text-xs text-white/60 hover:text-white/90"
            >
              Clear
            </button>
          </div>
          <textarea
            value={mounted ? bio : ""}
            onChange={(e) => appActions.setAssistant({ bio: e.target.value })}
            placeholder="Briefly describe your company, offerings, and who you serve."
            rows={5}
            className={[lexed.className, "w-full px-3 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 text-sm tracking-[0.01em] leading-relaxed"].join(" ")}
            style={{ wordSpacing: '0.02em' }}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs md:text-sm font-medium text-white/80">Intent</label>
            <button
              type="button"
              onClick={() => appActions.setAssistant({ intent: "" })}
              className="text-[11px] md:text-xs text-white/60 hover:text-white/90"
            >
              Clear
            </button>
          </div>
          <textarea
            value={mounted ? intent : ""}
            onChange={(e) => appActions.setAssistant({ intent: e.target.value })}
            placeholder="What should the assistant achieve on calls?"
            rows={4}
            className={[lexed.className, "w-full px-3 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 text-sm tracking-[0.01em] leading-relaxed"].join(" ")}
            style={{ wordSpacing: '0.02em' }}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs md:text-sm font-medium text-white/80">Success criteria</label>
            <button
              type="button"
              onClick={() => appActions.setAssistant({ success: "" })}
              className="text-[11px] md:text-xs text-white/60 hover:text-white/90"
            >
              Clear
            </button>
          </div>
          <textarea
            value={mounted ? success : ""}
            onChange={(e) => appActions.setAssistant({ success: e.target.value })}
            placeholder="Define measurable outcomes: booked next steps, demo scheduled, trial started, etc."
            rows={4}
            className={[lexed.className, "w-full px-3 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 text-sm tracking-[0.01em] leading-relaxed"].join(" ")}
            style={{ wordSpacing: '0.02em' }}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <label className="block text-xs md:text-sm font-medium text-white/80">Agenda</label>
            {agenda.length > 0 && (
              <button
                type="button"
                onClick={() => appActions.setAssistant({ agenda: [] })}
                className="text-[11px] md:text-xs text-white/60 hover:text-white/90"
              >
                Clear all
              </button>
            )}
          </div>
          {(mounted ? agenda.length === 0 : true) ? (
            <div className="border border-dashed border-white/15 rounded-xl bg-white/[0.03] px-4 py-4 text-xs text-white/70 flex items-center justify-between gap-3">
              <span>No agenda items yet. Click Add to outline the talking points you want covered.</span>
              {mounted && (
                <button
                  type="button"
                  onClick={addAgendaItem}
                  title="Add first agenda item"
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 border border-white/20 bg-white/10 text-white/90 hover:bg-white/20 transition-colors"
                >
                  <IconPlus className="h-4 w-4" />
                  Add
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-white/[0.015] px-3 py-2.5 sm:px-4 sm:py-3.5 space-y-1.5 shadow-inner flex flex-col items-start">
              {mounted && agenda.map((item, idx) => (
                <div
                  key={`agenda-${idx}`}
                  className="flex items-center gap-2 rounded-lg bg-[#041a30]/85 px-2.5 py-1.25 shadow-[inset_0_0_0_1px_rgba(80,145,255,0.08)] w-full sm:w-[52%]"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/12 border border-white/20 text-[12px] font-semibold text-white/85 self-center">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <textarea
                      value={item}
                      onChange={(e) => updateAgendaItem(idx, e.target.value)}
                      placeholder="Add a talking point or question for this meeting."
                      rows={2}
                      className={[lexed.className, "w-full resize-none rounded-md border border-white/15 bg-white/10 px-2 py-1 text-[13px] text-white placeholder-white/45 focus:border-white/35 focus:outline-none backdrop-blur-sm tracking-[0.01em] leading-relaxed"].join(" ")}
                      style={{ wordSpacing: '0.02em' }}
                    />
                  </div>
                  <div className="flex items-center gap-1 ml-1 sm:ml-2">
                    {idx === agenda.length - 1 && (
                      <button
                        type="button"
                        onClick={addAgendaItem}
                        title="Add agenda item"
                        className="inline-flex items-center justify-center rounded-full p-1 text-white/60 hover:text-cyan-200 hover:bg-cyan-400/10 transition-colors"
                      >
                        <IconPlus className="h-4 w-4" />
                      </button>
                    )}
                    {agenda.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeAgendaItem(idx)}
                        className="inline-flex items-center justify-center rounded-full p-1 text-white/50 hover:text-red-200 hover:bg-red-400/10 transition-colors"
                        title="Remove"
                      >
                        <IconTrash className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/30 transition-all w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-white/20"
          >
            {saving ? "Saving…" : "Save"}
          </button>
          {saved && <span className="text-xs md:text-sm text-green-300">Saved</span>}
          {saveError && <span className="text-xs md:text-sm text-red-300">{saveError}</span>}
        </div>
      </div>

      {/* URL hint removed per request */}
    </div>
  )
}
