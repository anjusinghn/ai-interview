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
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">Cluely vs Saleslift</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            See how Saleslift compares to traditional meeting assistants
          </p>
        </motion.div>

        <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          {/* subtle radial glow */}
          <div className="pointer-events-none absolute -inset-1 rounded-[1.25rem] opacity-40" style={{
            background: "radial-gradient(120% 80% at 50% 0%, rgba(59,130,246,0.10) 0%, rgba(59,130,246,0.04) 35%, transparent 60%)"
          }} />

          <div className="relative grid grid-cols-3 md:grid-cols-5 bg-gradient-to-r from-white/10 via-white/5 to-transparent backdrop-blur-sm p-3 md:p-4 font-semibold text-white border-b border-white/15">
            <div></div>
            <div className="md:col-span-2 text-center text-sm md:text-base">
              <span className="inline-flex items-center justify-center gap-2 px-3 py-1 text-blue-200">Saleslift</span>
            </div>
            <div className="md:col-span-2 text-center text-sm md:text-base">
              <span className="inline-flex items-center justify-center gap-2 px-3 py-1 text-white/80">Cluely</span>
            </div>
          </div>

          {comparisonData.map((row, index) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
                delay: index * 0.1,
              }}
              className="grid grid-cols-3 md:grid-cols-5 p-3 md:p-4 gap-2 border-b border-white/15 last:border-b-0 hover:bg-white/5 even:bg-white/5 transition-colors duration-200"
            >
              <div className="font-medium text-white flex items-center text-sm md:text-base">{row.feature}</div>
              <div className="hidden md:flex items-center justify-center">
                <StatusIcon status={row.Saleslift.status} />
              </div>
              <div className="flex items-center">
                <span className="text-xs md:text-sm text-white/90 whitespace-pre-wrap">
                  {row.Saleslift.text}
                </span>
              </div>
              <div className="hidden md:flex items-center justify-center">
                <StatusIcon status={row.cluely.status} />
              </div>
              <div className="flex items-center">
                <span className="text-xs md:text-sm text-white/80 whitespace-pre-wrap">
                  {row.cluely.text}
                </span>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}
