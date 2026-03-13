"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, ArrowDown } from "lucide-react"
import { Patrick_Hand } from "next/font/google"

const hand = Patrick_Hand({ subsets: ["latin"], weight: "400" })

// Custom icons for steps
const InviteIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
    <rect fill="#fff" height="22" width="22" x="13" y="13"/>
    <polygon fill="#1e88e5" points="25.68,20.92 26.688,22.36 28.272,21.208 28.272,29.56 30,29.56 30,18.616 28.56,18.616"/>
    <path d="M22.943,23.745c0.625-0.574,1.013-1.37,1.013-2.249c0-1.747-1.533-3.168-3.417-3.168 c-1.602,0-2.972,1.009-3.33,2.453l1.657,0.421c0.165-0.664,0.868-1.146,1.673-1.146c0.942,0,1.709,0.646,1.709,1.44 c0,0.794-0.767,1.44-1.709,1.44h-0.997v1.728h0.997c1.081,0,1.993,0.751,1.993,1.64c0,0.904-0.866,1.64-1.931,1.64 c-0.962,0-1.784-0.61-1.914-1.418L17,26.802c0.262,1.636,1.81,2.87,3.6,2.87c2.007,0,3.64-1.511,3.64-3.368 C24.24,25.281,23.736,24.363,22.943,23.745z" fill="#1e88e5"/>
    <polygon fill="#fbc02d" points="34,42 14,42 13,38 14,34 34,34 35,38"/>
    <polygon fill="#4caf50" points="38,35 42,34 42,14 38,13 34,14 34,34"/>
    <path d="M34,14l1-4l-1-4H9C7.343,6,6,7.343,6,9v25l4,1l4-1V14H34z" fill="#1e88e5"/>
    <polygon fill="#e53935" points="34,34 34,42 42,34"/>
    <path d="M39,6h-5v8h8V9C42,7.343,40.657,6,39,6z" fill="#1565c0"/>
    <path d="M9,42h5v-8H6v5C6,40.657,7.343,42,9,42z" fill="#1565c0"/>
  </svg>
)

const RunsIcon = ({ className }: { className?: string }) => (
  <img
    src="/logo.svg"
    alt="Saleslift"
    className={className}
    width={48}
    height={48}
    style={{
      filter:
        "invert(36%) sepia(98%) saturate(2020%) hue-rotate(196deg) brightness(94%) contrast(92%)",
    }}
  />
)

const AutoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
    <path d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z" fill="#4caf50"/>
    <path d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z" fill="#1e88e5"/>
    <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17"/>
    <path d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z" fill="#c62828"/>
    <path d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z" fill="#fbc02d"/>
  </svg>
)

const steps = [
  {
    icon: InviteIcon,
    title: "Post Job & Upload Candidates",
    description: "Create job listings or upload applicant data instantly.",
    step: "1",
  },
  {
    icon: RunsIcon,
    title: "AI Conducts Interviews",
    description: "Schedules and runs natural screening conversations automatically.",
    step: "2",
  },
  {
    icon: AutoIcon,
    title: "Get Ranked Insights",
    description: "Review detailed reports with hiring recommendations and scores.",
    step: "3",
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="how-it-works" className="ocean-bg pt-4 md:pt-6 pb-12 md:pb-16 relative overflow-hidden" ref={ref}>
      {/* Different shade overlay with slanted bottom clip to blend edge */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,23,43,0.10), rgba(0,43,76,0.30), rgba(0,62,115,0.60))",
          clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 80px), 0 100%)",
        }}
      />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">
            How It Works
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Three simple steps to automate your hiring pipeline
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col items-center text-center max-w-xs w-full"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`absolute -top-2 -right-2 w-8 h-8 bg-white/15 backdrop-blur-lg text-white rounded-full flex items-center justify-center border border-white/25 transform -rotate-6 ${hand.className} text-lg md:text-xl font-normal`}>
                  {step.step}
                </div>
              </div>

              <h3 className="text-xl font-light text-white tracking-tight mb-2">
                {step.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {step.description}
              </p>

              {/* Arrow Connector */}
              {index < steps.length - 1 && (
                <>
                  {/* Desktop horizontal arrow */}
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-8 transform -translate-y-1/2 h-6 w-6 text-white/60" />
                  {/* Mobile vertical arrow */}
                  <ArrowDown className="lg:hidden mt-6 mb-2 h-6 w-6 text-white/60" />
                </>
              )}

              {/* Connector */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
                  style={{ originX: 0 }}
                >
                  <motion.div
                    className="absolute top-0 right-0 w-2 h-2 bg-white/50 rounded-full"
                    animate={{ x: [0, 8, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      delay: 0.8 + index * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}