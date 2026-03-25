"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useMemo, useEffect } from "react"
import { FileText, Mic, MessageSquare, ListChecks, Star, Send, Inbox, Bot, User, Sparkles } from "lucide-react"
 

export default function MeetingsAutopilot() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  // Drag/drop state for Post-interview actions
  const [actionSuggestions, setActionSuggestions] = useState<string[]>([
    'Send interview summary',
    'List candidate strengths',
    "What's their experience level?",
    'List technical skills',
    'Rate communication clarity',
    'Schedule next round',
    'Compare with job requirements',
    'Generate hiring recommendation',
  ])
  const [basket, setBasket] = useState<string[]>([])
  const basketRef = useRef<HTMLDivElement | null>(null)
  const floatAreaRef = useRef<HTMLDivElement | null>(null)
  const pillDelays = useMemo(() => actionSuggestions.map((_, i) => 0.6 + (i % 5) * 0.15), [actionSuggestions])

  // Ask-anything state
  type ChatMessage = { role: "user" | "ai"; text: string }
  const [askInput, setAskInput] = useState<string>("")
  const [askMessages, setAskMessages] = useState<ChatMessage[]>([
    { role: "user", text: "What are the candidate's key strengths?" },
    { role: "ai", text: "Strong technical skills and communication.\n• 5 years React experience\n• Excellent problem-solving approach\n• Team leadership experience" },
  ])
  const askPresetAnswers = useMemo<Record<string, string>>(
    () => ({
      "Summarize interview": [
        "Summary",
        "• Candidate: Sarah Chen, Senior Frontend Engineer with 5 years experience",
        "• Skills: React, TypeScript, Node.js, team leadership",
        "• Fit: Strong—excellent communication and problem-solving",
        "• Assessment: 8.5/10 overall score",
        "• Recommendation: Move to final round",
      ].join("\n"),
      "List candidate strengths": [
        "Key Strengths",
        "• 5+ years React & TypeScript experience",
        "• Led team of 4 developers at previous role",
        "• Strong system design understanding",
        "• Excellent communication and confidence",
        "• Cultural fit: collaborative, growth mindset",
      ].join("\n"),
      "Show risks": [
        "Risks",
        "• Budget approval pending with finance",
        "• Timeline pressure: aiming for go-live in ~6 weeks",
        "• Data privacy review still open",
        "• Integration effort with HubSpot unknown",
      ].join("\n"),
      "Next steps": [
        "Next steps",
        "• Tue 3pm: 30-min deep dive",
        "• Prepare tailored demo focused on budget workflows",
        "• Draft pilot plan (2 weeks, 3 reps) + success criteria",
        "• Confirm pricing, security, and timeline",
      ].join("\n"),
      "Find key moments": [
        "Key moments",
        "[00:12] Opening & agenda",
        "[02:08] Budget tracking pain called out",
        "[05:44] Automation of notes/tasks impressed prospect",
        "[09:31] Asked to schedule next steps",
      ].join("\n"),
    }),
    [],
  )
  const askSuggestions = useMemo(
    () => [
      "Summarize call",
      "List action items",
      "Show risks",
      "Next steps",
      "Find key moments",
    ],
    [],
  )
  const handleAskSuggestion = (query: string) => {
    const answer = askPresetAnswers[query]
    setAskMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      { role: "ai", text: answer ?? "Got it — pulling that from the meeting context." },
    ])
  }

  const handleAskSend = () => {
    const trimmed = askInput.trim()
    if (!trimmed) return
    setAskMessages((prev) => [...prev, { role: "user", text: trimmed }])
    setAskInput("")
    // If input matches a suggestion, use fixed answer; otherwise, generic demo reply
    const preset = askPresetAnswers[trimmed]
    const response = preset ?? "Here are the highlights related to that:\n• Pricing discussed with finance\n• Timeline suggested: 6 weeks to go-live"
    setTimeout(() => {
      setAskMessages((prev) => [
        ...prev,
        { role: "ai", text: response },
      ])
    }, 300)
  }

  // Mobile cards content
  const items = [
    {
      title: "AI Interview Transcription",
      icon: Mic,
      example: "Real-time transcript with candidate responses and behavioral insights.",
      body: "Capture every detail. Accurate transcription of screening conversations.",
    },
    {
      title: "Screening Report",
      icon: FileText,
      example: "Report: Skills assessment, communication clarity, cultural fit, scores.",
      body: "Detailed evaluation reports auto-generated with hiring recommendations.",
    },
    {
      title: "Post-interview actions",
      icon: ListChecks,
      example: "Auto-send: Thank you email, schedule next round, update ATS status.",
      body: "Automated follow-ups: emails, scheduling, and candidate tracking.",
    },
    {
      title: "Ask anything",
      icon: MessageSquare,
      example: "Q: What's their technical depth? A: Advanced React, solid algorithms.",
      body: "Query interview data like a knowledge base. Get instant answers.",
    },
  ]
  // No special mobile scroll behavior; stack cards vertically on mobile

  return (
    <section id="autopilot" className="ocean-bg py-16 md:py-24 relative overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,23,43,0.15), rgba(0,43,76,0.35), rgba(0,62,115,0.60))",
          clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 80px), 0 100%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-3">
            Complete Recruitment Automation
          </h2>
          <p className="text-lg text-white/70">From Posting to Hiring Decision</p>
        </motion.div>

        {/* Mobile: Stack 4 cards vertically; Desktop: 2x2 grid */}
        <div className="block md:hidden relative -mx-4 px-4">
          <div className="flex flex-col gap-4">
              {items.map((it, idx) => (
              <div key={`m-${it.title}-${idx}`} className="w-full">
                <div className={`relative p-5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/20 shadow-xl overflow-hidden flex flex-col`}>
                  <div className="mb-4">
                    <div className={`${it.title === 'AI Transcription' ? 'w-10 h-10' : 'w-12 h-12'} bg-black/60 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center`}>
                      {/* icon */}
                      {it.title === 'AI Transcription' ? (
                        <img src="/ai-transcription.svg" alt="AI Transcription" className="w-5 h-5 object-contain" />
                      ) : it.title === 'Meeting notes' ? (
                        <img src="/ai-notes.svg" alt="Meeting notes" className="w-6 h-6 object-contain" />
                      ) : it.title === 'Post-meeting actions' ? (
                        <img src="/post-actions.svg" alt="Post-meeting actions" className="w-6 h-6 object-contain" />
                      ) : it.title === 'Ask anything' ? (
                        <img src="/ask.png" alt="Ask anything" className="w-6 h-6 object-contain" />
                      ) : (
                        <it.icon className={`${it.title === 'AI Transcription' ? 'w-5 h-5' : 'w-6 h-6'} text-white/80`} />
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2 leading-tight">{it.title}</h3>
                  <p className="text-sm text-white/70 mb-3">{it.body}</p>
                  <div className={it.title === 'AI Transcription' ? "mt-2 flex-1 flex flex-col min-h-0" : it.title === 'Meeting notes' ? "mt-2 flex-1 flex flex-col min-h-0" : it.title === 'Ask anything' ? "mt-2 flex-1 flex flex-col min-h-0" : "mt-auto"}>
                    {/* reuse same bodies via simple conditional render by title */}
                    {it.title === 'AI Transcription' ? (
                      <div className="mt-3 flex-1 flex flex-col min-h-0 rounded-xl border border-white/10 bg-black/60 overflow-hidden font-light">
                        <div className="flex items-center justify-between px-3 py-2 bg-black/70 border-b border-white/10 flex-shrink-0">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-white/30" />
                            <span className="h-2 w-2 rounded-full bg-white/30" />
                            <span className="h-2 w-2 rounded-full bg-white/30" />
                          </div>
                          <span className="text-[10px] text-white/60">Live transcript</span>
                        </div>
                        <div className="relative flex-1 min-h-0 overflow-y-auto">
                          <div className="absolute inset-0 pointer-events-none" style={{ background: 'repeating-linear-gradient(to bottom, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 28px)' }} />
                          <div className="absolute top-0 bottom-0 left-10 w-px bg-red-300/30" />
                          <div className="relative py-2">
                            {/* transcript rows */}
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[00:12]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">AI Interviewer</span><p className="text-xs text-white/90">Welcome Sarah! Let's start with your experience with React. I’ll walk you through a quick overview.</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[02:08]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Sarah (Candidate)</span><p className="text-xs text-white/90">I've been working with React for <span className="text-blue-200">5 years</span>, focusing on component architecture.</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[03:16]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">AI Interviewer</span><p className="text-xs text-white/90">Can you describe a <span className="text-blue-200">key moments</span>.</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[05:44]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Alex (Prospect)</span><p className="text-xs text-white/90">We also need help with <span className="text-blue-200">follow‑ups</span> after calls.</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[07:22]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span><p className="text-xs text-white/90">We generate summaries, action items, and a ready email draft.</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[09:31]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Alex (Prospect)</span><p className="text-xs text-white/90">Great—can we schedule a pilot next week?</p></div>
                            <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5"><span className="text-[10px] text-white/50 mt-0.5">[12:10]</span><span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span><p className="text-xs text-white/90">Absolutely—Tuesday 3pm works. I’ll send an invite.</p></div>
                          </div>
                        </div>
                      </div>
                    ) : it.title === 'Meeting notes' ? (
                      <div className="mt-2 flex-1 flex flex-col min-h-[420px] rounded-xl border border-white/10 bg-black/60 overflow-hidden font-light">
                        {/* header - match desktop style */}
                        <div className="px-3 py-2 bg-black/70 border-b border-white/10 flex items-center justify-between flex-shrink-0">
                          <div className="flex items-center gap-2 text-white/80 text-xs">
                            <FileText className="w-3.5 h-3.5 text-white/70" />
                            Meeting notes
                          </div>
                          <div className="text-[10px] text-white/50">Today • 2:45 AM • Jim, Michaela +5</div>
                        </div>
                        {/* body - scrollable like desktop content, mobile friendly */}
                        <div className="p-4 space-y-5 flex-1 min-h-0 overflow-y-auto">
                          {/* section */}
                          <div>
                            <h4 className="text-sm font-light text-white mb-2">About them</h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-4/5" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-2/3" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-light text-white mb-2">Key takeaways</h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-3/4" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-1/2" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-light text-white mb-2">Decision-making insights</h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-4/5" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-4/6" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-2/3" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-light text-white mb-2">Budget & Timeline</h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-4/5" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-3/4" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-light text-white mb-2">Next Steps</h4>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-2/3" />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                                <div className="h-2 bg-white/20 rounded-full w-1/2" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : it.title === 'Ask anything' ? (
                      <div className="mt-2 flex-1 flex flex-col min-h-0 rounded-xl border border-white/10 bg-black/60 overflow-hidden font-light text-[13px] md:text-[14px]">
                        <div className="px-3 py-2 bg-black/70 border-b border-white/10 flex items-center justify-between flex-shrink-0"><div className="flex items-center gap-2 text-white/80 text-xs">Chat about this meeting</div><div className="text-[10px] text-white/50">Instant</div></div>
                        <div className="p-3 space-y-2 flex-1 min-h-0 overflow-y-auto">
                          {askMessages.map((m, i)=>(<div key={i} className={`flex items-start gap-2 ${m.role==='user'?'justify-end':''}`}><div className={`${m.role==='user'?'bg-blue-400/20 border-blue-300/20 rounded-br-sm':'bg-white/10 border-white/20 rounded-bl-sm'} max-w-[78%] rounded-xl px-3 py-2 text-xs text-white/90 shadow-sm border`}>{m.text}</div></div>))}
                          {/* suggestion chips */}
                          <div className="flex flex-wrap gap-2 pt-1">
                            {askSuggestions.map((s, i) => (
                              <motion.button
                                key={s}
                                onClick={() => handleAskSuggestion(s)}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 * i }}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/85 border border-white/20 text-[11px] shadow-sm hover:bg-white/15"
                              >
                                <Sparkles className="w-3 h-3 text-white/70" />
                                {s}
                              </motion.button>
                            ))}
                          </div>
                        </div>
                        {/* input */}
                        <div className="px-3 pb-3 flex-shrink-0">
                          <div className="flex items-center justify-between gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2">
                            <div className="flex items-center gap-2 text-white/90">
                              <span className="h-5 w-[2px] bg-green-300 rounded-full" />
                              <input value={askInput} onChange={(e)=>setAskInput(e.target.value)} className="bg-transparent outline-none text-xs md:text-sm placeholder-white/60 text-white w-48 md:w-72" placeholder="Ask about the meeting..." />
                            </div>
                            <button onClick={handleAskSend} className="p-2 rounded-lg bg-white/15 border border-white/20 text-white/90 hover:bg-white/20 transition-colors">
                              <Send className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : it.title === 'Post-meeting actions' ? (
                      <div className="mt-2 rounded-xl border border-white/10 bg-black/60 overflow-hidden p-3 relative font-light min-h-[420px]">
                        <div className="relative z-10 space-y-3">
                          {/* suggestions grid (mobile-friendly) */}
                          <div className="rounded-lg border border-white/10 bg-black/50 p-2 min-h-[7rem]">
                            <div className="flex flex-wrap gap-2">
                              {actionSuggestions.length === 0 ? (
                                <span className="text-xs text-white/60">All set. Add more from the basket below.</span>
                              ) : (
                                actionSuggestions.map((s, idx) => (
                                  <motion.button
                                    key={s}
                                    type="button"
                                    onClick={() => {
                                      setActionSuggestions((prev) => prev.filter((t) => t !== s))
                                      setBasket((prev) => [...prev, s])
                                    }}
                                    initial={{ opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.03 * idx }}
                                    className="px-3 py-1.5 rounded-full bg-white/10 text-white/85 border border-white/20 text-[11px] shadow-sm backdrop-blur-md"
                                  >
                                    {s}
                                  </motion.button>
                                ))
                              )}
                            </div>
                          </div>

                          {/* basket drop zone */}
                          <div className="mx-auto max-w-sm">
                            <div className="flex items-center justify-between gap-3 bg-black/60 border border-white/20 rounded-xl px-3 py-2.5">
                              <div className="flex items-center gap-2 text-white/90 whitespace-nowrap">
                                <span className="h-5 w-[2px] bg-green-300 rounded-full" />
                                <span className="text-xs">Ask about meeting</span>
                              </div>
                              <div ref={basketRef} className="relative flex items-center">
                                <div className="relative h-9 w-12">
                                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-8 rounded-full border border-white/30 bg-black/60" />
                                  <div className="absolute bottom-0 left-0 right-0 h-7 rounded-md border border-white/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_8px,transparent_8px),linear-gradient(225deg,rgba(255,255,255,0.12)_8px,transparent_8px)] [background-size:12px_12px] bg-black/60 shadow-inner" />
                                  <div className="absolute bottom-0 left-0 right-0 h-7 rounded-md ring-1 ring-white/20" />
                                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 grid place-items-center">
                                    <Inbox className="w-4 h-4 text-white/70" />
                                  </div>
                                </div>
                                {basket.length > 0 && (
                                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-400 text-[10px] grid place-items-center text-[#00172B] font-semibold">
                                    {basket.length}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3 rounded-xl border border-white/15 bg-white/5 overflow-hidden p-4" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-6 md:gap-8 items-stretch">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 * idx }}
              className="relative p-6 rounded-2xl bg-white/8 backdrop-blur-xl border border-white/20 shadow-xl overflow-hidden hover:bg-white/10 hover:border-white/30 transition-colors h-full md:h-[460px] flex flex-col"
            >
              {/* soft corner glow */}
              <div className="pointer-events-none absolute -inset-0.5 rounded-3xl opacity-30" style={{
                background: "radial-gradient(90% 60% at 0% 0%, rgba(147,197,253,0.18) 0%, transparent 60%), radial-gradient(90% 60% at 100% 100%, rgba(59,130,246,0.12) 0%, transparent 60%)"
              }} />

              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-4">
                  <div className={`${it.title === 'AI Transcription' ? 'w-10 h-10' : 'w-12 h-12'} bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center`}>
                    {it.title === 'AI Transcription' ? (
                      <img src="/ai-transcription.svg" alt="AI Transcription" className="w-5 h-5 object-contain" />
                    ) : it.title === 'Meeting notes' ? (
                      <img src="/ai-notes.svg" alt="Meeting notes" className="w-6 h-6 object-contain" />
                    ) : it.title === 'Post-meeting actions' ? (
                      <img src="/post-actions.svg" alt="Post-meeting actions" className="w-6 h-6 object-contain" />
                    ) : it.title === 'Ask anything' ? (
                      <img src="/ask.png" alt="Ask anything" className="w-6 h-6 object-contain" />
                    ) : (
                      <it.icon className={`${it.title === 'AI Transcription' ? 'w-5 h-5' : 'w-6 h-6'} text-white/80`} />
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-white mb-2 leading-tight">{it.title}</h3>
                <p className="text-sm text-white/70 mb-3">{it.body}</p>
                <div className={it.title === 'AI Transcription' ? "mt-2 flex-1 flex flex-col min-h-0" : it.title === 'Meeting notes' ? "mt-2 flex-1 flex flex-col min-h-0" : "mt-auto"}>
                {it.title === 'AI Transcription' ? (
                  <div className="mt-3 flex-1 flex flex-col min-h-0 rounded-xl border border-white/10 bg-black/50 overflow-hidden font-light">
                    {/* mini UI header */}
                    <div className="flex items-center justify-between px-3 py-2 bg-black/60 border-b border-white/10 flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                      </div>
                      <span className="text-[10px] text-white/60">Live transcript</span>
                    </div>
                    {/* notebook-themed body */}
                    <div className="relative flex-1 min-h-0 overflow-y-auto">
                      {/* ruled paper lines */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 28px)",
                        }}
                      />
                      {/* margin line */}
                      <div className="absolute top-0 bottom-0 left-10 w-px bg-red-300/30" />

                      <div className="relative py-2">
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[00:12]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span>
                          <p className="text-xs text-white/90">Welcome! I’ll walk you through a quick overview.</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[02:08]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Alex (Prospect)</span>
                          <p className="text-xs text-white/90">We’re exploring tools that help with <span className="text-blue-200">budget</span> tracking and follow-ups.</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[03:16]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span>
                          <p className="text-xs text-white/90">We automatically tag <span className="text-blue-200">key moments</span> and tasks.</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[05:44]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span>
                          <p className="text-xs text-white/90">Great—Saleslift automates notes, tasks, and emails after meetings.</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[07:22]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Alex (Prospect)</span>
                          <p className="text-xs text-white/90">Can it draft a follow‑up email automatically?</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[09:31]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/20">Alex (Prospect)</span>
                          <p className="text-xs text-white/90">Can we schedule next steps for next Tuesday?</p>
                        </div>
                        <div className="flex items-start gap-2 min-h-[28px] pl-14 pr-3 py-1.5">
                          <span className="text-[10px] text-white/50 mt-0.5">[10:48]</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-400/15 text-blue-200 border border-blue-300/20">You</span>
                          <p className="text-xs text-white/90">Yes—summary, action items, and email are ready instantly.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : it.title === 'Meeting notes' ? (
                  <div className="mt-2 flex-1 flex flex-col min-h-0 rounded-xl border border-white/10 bg-black/50 overflow-hidden font-light">
                    {/* header */}
                    <div className="px-3 py-2 bg-black/60 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/80 text-xs">
                        <FileText className="w-3.5 h-3.5 text-white/70" />
                        Meeting notes
                      </div>
                      <div className="text-[10px] text-white/50">Today • 2:45 AM • Jim, Michaela +5</div>
                    </div>
                    {/* body */}
                    <div className="p-4 space-y-5">
                      {/* section */}
                      <div>
                        <h4 className="text-sm font-light text-white mb-2">About them</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-4/5" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-2/3" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-light text-white mb-2">Key takeaways</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-3/4" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-1/2" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-light text-white mb-2">Decision-making insights</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-4/5" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-4/6" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-2/3" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-light text-white mb-2">Budget & Timeline</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-4/5" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-3/4" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-light text-white mb-2">Next Steps</h4>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-2/3" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                            <div className="h-2 bg-white/20 rounded-full w-1/2" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : it.title === 'Ask anything' ? (
                  <div className="mt-3 rounded-xl border border-white/10 bg-black/50 overflow-hidden font-light">
                    {/* mini chat UI */}
                    <div className="px-3 py-2 bg-black/60 border-b border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white/80 text-xs">
                        <MessageSquare className="w-3.5 h-3.5 text-white/70" />
                        Chat about this meeting
                      </div>
                      <div className="text-[10px] text-white/50">Instant answers</div>
                    </div>
                    <div className="p-3 space-y-2 max-h-48 overflow-y-auto">
                      {askMessages.map((m, idx) => (
                        <div key={idx} className={`flex items-start gap-2 ${m.role === 'user' ? 'justify-end' : ''}`}>
                          {m.role === 'ai' && (
                            <div className="h-6 w-6 rounded-full bg-white/10 border border-white/20 grid place-items-center">
                              <Bot className="w-3.5 h-3.5 text-white/80" />
                            </div>
                          )}
                          <div className={`${m.role === 'user' ? 'bg-blue-400/20 border-blue-300/20 rounded-br-sm' : 'bg-white/10 border-white/20 rounded-bl-sm'} max-w-[78%] rounded-xl px-3 py-2 text-xs text-white/90 shadow-sm border`}> 
                            {m.text.split('\n').map((line, i) => (
                              <p key={i} className="whitespace-pre-wrap">{line}</p>
                            ))}
                          </div>
                          {m.role === 'user' && (
                            <div className="h-6 w-6 rounded-full bg-white/10 border border-white/20 grid place-items-center">
                              <User className="w-3.5 h-3.5 text-white/80" />
                            </div>
                          )}
                        </div>
                      ))}
                      {/* suggestion chips */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {askSuggestions.map((s, i) => (
                          <motion.button
                            key={s}
                            onClick={() => handleAskSuggestion(s)}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * i }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/85 border border-white/20 text-[11px] shadow-sm hover:bg-white/15"
                          >
                            <Sparkles className="w-3 h-3 text-white/70" />
                            {s}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    {/* input */}
                    <div className="px-3 pb-3">
                      <div className="flex items-center justify-between gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2">
                        <div className="flex items-center gap-2 text-white/90">
                          <span className="h-5 w-[2px] bg-green-300 rounded-full" />
                          <input value={askInput} onChange={(e)=>setAskInput(e.target.value)} className="bg-transparent outline-none text-xs md:text-sm placeholder-white/60 text-white w-48 md:w-72" placeholder="Ask about the meeting..." />
                        </div>
                        <button onClick={handleAskSend} className="p-2 rounded-lg bg-white/15 border border-white/20 text-white/90 hover:bg-white/20 transition-colors">
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : it.title === 'Post-meeting actions' ? (
                  <div className="mt-3 rounded-xl border border-white/10 bg-black/50 overflow-hidden p-4 relative font-light">
                    <div className="relative z-10 space-y-4">

                      {/* draggable floating area (kept minimal as accent) */}
                       <div ref={floatAreaRef} className="relative h-40 md:h-44 overflow-hidden rounded-lg">
                        <div className="absolute inset-0 flex flex-wrap content-start gap-2 p-2">
                          {actionSuggestions.map((s, idx) => (
                            <motion.div
                              key={s}
                              drag
                              dragConstraints={floatAreaRef}
                              whileDrag={{ scale: 1.05 }}
                              onDragEnd={(e: any) => {
                                const br = basketRef.current?.getBoundingClientRect()
                                const target = (e.target as HTMLElement)
                                const tr = target.getBoundingClientRect()
                                const cx = tr.left + tr.width / 2
                                const cy = tr.top + tr.height / 2
                                if (br && cx >= br.left && cx <= br.right && cy >= br.top && cy <= br.bottom) {
                                  setActionSuggestions((prev) => prev.filter((t) => t !== s))
                                  setBasket((prev) => [...prev, s])
                                }
                              }}
                              animate={{ y: [0, -6, 0] }}
                              transition={{ duration: pillDelays[idx], repeat: Infinity, ease: "easeInOut", delay: (idx % 5) * 0.1 }}
                              className="cursor-grab active:cursor-grabbing select-none px-3 py-1.5 rounded-full bg-white/10 text-white/85 border border-white/20 text-[11px] md:text-xs shadow-sm backdrop-blur-md"
                            >
                              {s}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* ask box with basket drop zone - styled like a basket */}
                      <div className="mx-auto max-w-md">
                        <div className="flex items-center justify-between gap-4 bg-black/60 border border-white/20 rounded-xl px-4 py-2.5">
                          <div className="flex items-center gap-2 text-white/90 whitespace-nowrap">
                            <span className="h-5 w-[2px] bg-green-300 rounded-full" />
                            <span className="text-sm">Ask about meeting</span>
                          </div>
                          <div ref={basketRef} className="relative flex items-center">
                            <div className="relative h-10 w-14">
                              {/* handle */}
                              <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-9 rounded-full border border-white/30 bg-black/60" />
                              {/* basket body with weave pattern */}
                              <div className="absolute bottom-0 left-0 right-0 h-7 rounded-md border border-white/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_8px,transparent_8px),linear-gradient(225deg,rgba(255,255,255,0.12)_8px,transparent_8px)] [background-size:12px_12px] bg-black/60 shadow-inner" />
                              {/* drop zone overlay highlight */}
                              <div className="absolute bottom-0 left-0 right-0 h-7 rounded-md ring-1 ring-white/20" />
                              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 grid place-items-center">
                                <Inbox className="w-4 h-4 text-white/70" />
                              </div>
                            </div>
                            {basket.length > 0 && (
                              <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-400 text-[10px] grid place-items-center text-[#00172B] font-semibold">
                                {basket.length}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 p-3 rounded-xl bg-white/5 border border-white/15">
                    <p className="text-xs text-white/80">
                      <span className="text-white/60">Example:</span> {it.example}
                    </p>
                  </div>
                )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom highlight callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative overflow-hidden mt-12 md:mt-16 p-5 md:p-6 rounded-2xl bg-white/8 backdrop-blur-xl border border-white/20 text-white"
        >
          {/* animated thick water waves across full width with angled leading edge */}
          <motion.svg
            viewBox="0 0 720 140"
            className="pointer-events-none absolute -top-12 -left-[20%] w-[260%] h-40 opacity-60"
            initial={{ x: 0 }}
            animate={{ x: [0, -200, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          >
            <defs>
              <linearGradient id="waveFill1" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.35)" />
              </linearGradient>
              <linearGradient id="waveFill2" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(59,130,246,0.40)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.22)" />
              </linearGradient>
              <linearGradient id="waveFill3" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(59,130,246,0.28)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.16)" />
              </linearGradient>
              <filter id="blurWave" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
              </filter>
              {/* vertical fade */}
              <linearGradient id="fadeMaskV" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id="maskV">
                <rect x="0" y="0" width="100%" height="100%" fill="url(#fadeMaskV)" />
              </mask>
              {/* horizontal fade for edges to avoid straight cut */}
              <linearGradient id="fadeMaskH" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="10%" stopColor="white" />
                <stop offset="90%" stopColor="white" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
              <mask id="maskH">
                <rect x="0" y="0" width="100%" height="100%" fill="url(#fadeMaskH)" />
              </mask>
            </defs>
            <g mask="url(#maskV)">
              <g mask="url(#maskH)" filter="url(#blurWave)">
                <path d="M0,60 C60,35 120,85 180,60 C240,35 300,85 360,60 C420,35 480,85 540,60 C600,35 660,85 720,60 L720,140 L0,140 Z" fill="url(#waveFill1)"/>
                <path d="M0,72 C60,47 120,95 180,72 C240,47 300,95 360,72 C420,47 480,95 540,72 C600,47 660,95 720,72 L720,140 L0,140 Z" fill="url(#waveFill2)"/>
                <path d="M0,84 C60,59 120,105 180,84 C240,59 300,105 360,84 C420,59 480,105 540,84 C600,59 660,105 720,84 L720,140 L0,140 Z" fill="url(#waveFill3)"/>
              </g>
            </g>
            {/* foam line */}
            <path d="M0,70 C60,50 120,90 180,70 C240,50 300,90 360,70 C420,50 480,90 540,70 C600,50 660,90 720,70" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          </motion.svg>

          <div className="relative z-10 flex items-center gap-3 md:gap-4">
            <div className="inline-flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" fill="currentColor" strokeWidth={1.5} />
            </div>
            <p className="text-sm md:text-base text-white/90">
              Your sales rep learns and adapts after every meeting—better responses, smarter follow-ups, higher win-rates.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

