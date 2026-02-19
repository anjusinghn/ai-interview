"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Bot,
  MessageSquare,
  Shield,
  Share,
  FileText,
  Clock,
  Mic,
  Video,
  Phone,
} from "lucide-react"

/* --------------------------------------------------------------------------- */
/* Data                                                                        */
/* --------------------------------------------------------------------------- */
const features = [
  {
    icon: Bot,
    title: "AI Sales Rep",
    description:
      "Joins Google Meet, Zoom, or Teams and runs the entire sales call end-to-end.",
    large: true,
  },
  {
    icon: MessageSquare,
    title: "Human-Like Conversation",
    description: "Speaks naturally, answers questions, adapts in real time.",
  },
  {
    icon: Shield,
    title: "Smart Objection Handling",
    description: "Turns “no” into “yes” with proven rebuttals.",
  },
  {
    icon: Share,
    title: "Instant Deck & Doc Sharing",
    description: "Displays slides or drops PDFs on cue—zero scramble.",
  },
  {
    icon: FileText,
    title: "Auto Notes + CRM Sync",
    description: "Real-time transcript, instant summary, CRM tasks.",
  },
  {
    icon: Clock,
    title: "24/7 Infinite Scale",
    description: "Deploy unlimited AI reps worldwide—no hiring gaps.",
    wide: true,
  },
]

/* --------------------------------------------------------------------------- */
/* Tiny frosted-glass Google-Meet mock-up (only Jamie + Saleslift AI)              */
/* --------------------------------------------------------------------------- */
function GlassGoogleMeet() {
  return (
    <div className="w-full max-w-sm mt-auto aspect-video rounded-2xl overflow-hidden bg-white/5 backdrop-blur-lg border border-white/15 shadow-lg flex flex-col">
      {/* Google Meet badge */}
      <div className="flex items-center gap-2 text-xs font-medium text-white/85 bg-white/10 backdrop-blur-sm px-2 py-1 rounded-full m-3">
        <Video className="w-3 h-3" />
        <span>Google Meet</span>
      </div>

      {/* 2-person grid fills the remaining space */}
