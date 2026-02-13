"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

type Plan = { name: string; features: string[] }

const pricingPlans: Plan[] = [
  {
    name: "Individual",
    features: [
      "1 AI sales rep",
      "Unlimited meetings",
      "AI Transcription",
      "Email support",
    ],
  },
  {
    name: "Small Business",
    features: [
      "Up to 5 AI sales reps",
      "AI Transcription",
      "Meeting notes",
      "Post-meeting actions",
      "Ask anything",
      "Learns and adapts",
      "Shared knowledge base",
      "CRM integration",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    features: [
      "Unlimited AI reps",
      "AI Transcription",
      "Meeting notes",
      "Post-meeting actions",
      "Ask anything",
      "Learns and adapts",
      "On-premise / VPC deployment",
      "Custom integrations",
      "CRM sync & analytics",
      "Dedicated CSM & SLA",
    ],
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
