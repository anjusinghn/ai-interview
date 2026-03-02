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
