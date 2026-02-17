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
