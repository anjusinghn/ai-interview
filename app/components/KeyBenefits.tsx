"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MessageSquare, Shield, Share, FileText, Users } from "lucide-react"

/* --------------------------------------------------------------------------- */
/* Data                                                                        */
/* --------------------------------------------------------------------------- */
const benefits = [
  {
    title: "Automated Scheduling",
    description: "Sends invites with time slots, confirms appointments instantly.",
    icon: Calendar,
  },
  {
    title: "Natural AI Conversations",
    description: "Engages candidates with human-like dialogue and adaptive questions.",
    icon: MessageSquare,
  },
  {
    title: "Smart Evaluation",
    description: "Assesses skills, tone, confidence, and cultural fit automatically.",
    icon: Shield,
  },
  {
    title: "Resume Parsing",
    description: "Extracts and enriches candidate profiles from resumes and LinkedIn.",
    icon: Share,
  },
  {
    title: "Detailed Reports",
    description: "Generates screening summaries with scores and recommendations.",
    icon: FileText,
  },
  {
    title: "Unlimited Capacity",
    description: "Screen candidates 24/7 across all time zones simultaneously.",
    icon: Users,
  },
] as const

/* --------------------------------------------------------------------------- */
/* Component                                                                    */
/* --------------------------------------------------------------------------- */
export default function KeyBenefits() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
