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
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-2">FAQ</h2>
          <p className="text-base md:text-lg text-white/70 max-w-2xl mx-auto">Frequently asked questions about Saleslift</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.1,
              }}
              className="border border-white/20 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-3.5 text-left flex items-center justify-between hover:bg-white/10 transition-colors duration-200"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-white pr-4 text-sm md:text-base">{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 md:h-5 md:w-5 text-white/60 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-3 text-white/70 leading-relaxed text-sm">{faq.answer}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
