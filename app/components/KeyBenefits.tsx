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
      id="key-benefits"
      ref={ref}
      className="ocean-bg py-10 md:py-14 relative overflow-hidden"
    >
      {/* Overlay shade */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/15 via-[#002B4C]/35 to-[#003E73]/60" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center text-2xl md:text-3xl font-light mb-8 md:mb-10"
        >
          Key Benefits
        </motion.h2>

        {/* Desktop: Horizontal infinite loop */}
        <div className="relative overflow-hidden hidden md:block">
          <motion.div
            animate={{
              x: [0, -50 * benefits.length],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-4"
          >
            {/* Duplicate items for seamless loop */}
            {[...benefits, ...benefits].map((b, idx) => (
              <motion.div
                key={`${b.title}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: (idx % benefits.length) * 0.1, ease: "easeOut" }}
                className="flex-shrink-0 w-60 p-4 bg-white/8 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl hover:bg-white/12 hover:border-white/30 transition-all duration-300"
              >
                <div className="mb-4">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center">
                    <b.icon className="w-5 h-5 text-white/80" />
                  </div>
                </div>
                <h3 className="text-base font-medium mb-2 leading-tight text-white/90">
                  {b.title}
                </h3>
                <p className="text-xs opacity-70 leading-relaxed text-white/70">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile: Horizontal infinite loop */}
        <div className="relative overflow-hidden md:hidden">
          <motion.div
            animate={{
              x: [0, -50 * benefits.length],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-3"
          >
            {/* Duplicate items for seamless loop */}
            {[...benefits, ...benefits].map((b, idx) => (
              <motion.div
                key={`mobile-${b.title}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: (idx % benefits.length) * 0.1, ease: "easeOut" }}
                className="flex-shrink-0 w-56 p-3.5 bg-white/8 backdrop-blur-xl border border-white/20 rounded-xl shadow-lg"
              >
                <div className="mb-3">
                  <div className="w-7 h-7 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md flex items-center justify-center">
                    <b.icon className="w-3.5 h-3.5 text-white/80" />
                  </div>
                </div>
                <h3 className="text-xs font-medium mb-1.5 leading-tight text-white/90">
                  {b.title}
                </h3>
                <p className="text-[11px] opacity-70 leading-relaxed text-white/70">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      {/* section separator line - inset from edges */}
      <div className="mt-6 md:mt-8 mb-0 px-4">
        <div className="mx-auto h-px w-[88%] md:w-[80%] bg-white/25 rounded-full" />
      </div>
    </section>
  )
}
