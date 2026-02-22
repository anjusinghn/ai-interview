"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Send } from "lucide-react"
import { Patrick_Hand } from "next/font/google"

const emailHand = Patrick_Hand({ subsets: ["latin"], weight: "400" })

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const openCalendly = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({
        url: 'https://calendly.com/rishivhavle21/15-mins-demo',
      })
    }
  }

  return (
    <section className="relative py-20 md:py-28 overflow-hidden ocean-bg" ref={ref}>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto bg-white/8 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {isInView && (
            <motion.div
              initial={{ x: 8, y: -12, rotate: -8, opacity: 0.95, scale: 0.9 }}
              animate={{
                x: ["8px", "8px", "50%", "120%"],
                y: ["-12px", "-12px", "-12px", "-160px"],
                rotate: [-8, -8, -4, 14],
                opacity: [0.95, 0.95, 1, 0],
                scale: [0.9, 0.9, 1, 1.08],
              }}
              transition={{ duration: 4.5, ease: "easeInOut", delay: 0.4, times: [0, 0.2, 0.8, 1] }}
              className="absolute -top-3 left-0 pointer-events-none"
              aria-hidden
            >
              <Send className="w-5 h-5 text-blue-200 drop-shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
            </motion.div>
          )}
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-6">
            Ready to Transform Your Hiring?
          </h2>
          <p className="text-white/80 mb-8 md:mb-10 max-w-3xl mx-auto">
            Let AI handle candidate screening while you focus on building your dream team.
          </p>
          <div className="flex items-center justify-center">
            <button
              onClick={openCalendly}
              className="bg-[#00172B] border border-white/40 text-white px-5 py-3 md:px-6 md:py-3.5 text-sm md:text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#00172B]/90 rounded-lg"
            >
              Book Demo
            </button>
          </div>
          <div className="mt-6 md:mt-8 flex items-center justify-center gap-2 text-white/85">
            <Mail className="w-4 h-4" />
            <a href="mailto:rishi@saleslift.in" className={`${emailHand.className} hover:underline`}>rishi@saleslift.in</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
