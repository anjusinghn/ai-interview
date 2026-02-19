"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check, X, AlertTriangle } from "lucide-react"

const comparisonData = [
  {
    feature: "Joins meeting",
    Saleslift: { status: "check", text: "As speaking rep" },
    cluely: { status: "x", text: "Silent overlay only" },
  },
  {
    feature: "Talks to prospect",
    Saleslift: { status: "check", text: "Yes" },
    cluely: { status: "x", text: "No" },
  },
  {
    feature: "Tailored prompts",
    Saleslift: { status: "check", text: "Context-aware" },
    cluely: { status: "warning", text: "Generic" },
  },
  {
    feature: "Model limits",
    Saleslift: { status: "check", text: "Unlimited*" },
    cluely: { status: "x", text: "5 daily on Free" },
  },

  {
    feature: "Human effort",
    Saleslift: { status: "check", text: "No" },
    cluely: { status: "x", text: "Yes" },
  },

]

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case "check":
      return <Check className="h-3.5 w-3.5 text-green-400" />
    case "x":
      return <X className="h-3.5 w-3.5 text-red-400" />
    case "warning":
      return <AlertTriangle className="h-3.5 w-3.5 text-yellow-400" />
    default:
      return null
  }
}

export default function Comparison() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="comparison" className="ocean-bg py-16 md:py-24 relative overflow-hidden" ref={ref}>
      {/* Different shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#003E73]/50 via-[#002B4C]/35 to-[#00172B]/20"></div>
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
