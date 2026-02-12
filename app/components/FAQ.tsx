"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Will attendees see Saleslift?",
    answer: "Yes. Saleslift will appear as a real person in the meeting.",
  },
  {
    question: "Which platforms are supported?",
    answer: "Google Meet currently. Zoom and Teams are in development.",
  },
  {
    question: "Is data secure?",
    answer: "Yes. End-to-end encryption, on-device processing; on-prem available.",
  },
  {
    question: "Does Free ever expire?",
    answer: "Never. Upgrade only when you need more AI minutes.",
  },
  {
    question: "Can Saleslift handle custom scripts?",
    answer: "Upload FAQs, pricing sheets, or playbooks—Saleslift uses them live.",
  },
  {
    question: "What languages are supported?",
    answer: "Multilingual speech + text; major global languages out of the box.",
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="ocean-bg py-10 md:py-14 relative overflow-hidden" ref={ref}>
      {/* Darker shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/20 via-[#002B4C]/40 to-[#003E73]/70"></div>
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
