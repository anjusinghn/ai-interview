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
      <div className="flex-1 grid grid-cols-2 gap-1 p-2 pt-4">
        {/* Jamie */}
        <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg text-white text-sm">
          Jamie
        </div>

        {/* You / Saleslift AI */}
        <div className="flex items-center justify-center bg-indigo-400/20 backdrop-blur-sm rounded-lg text-white font-semibold text-sm">
          Saleslift AI
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white/10 backdrop-blur-sm flex items-center justify-center gap-6 py-2 text-white/80">
        <Mic className="w-4 h-4" />
        <Phone className="w-4 h-4 rotate-135" />
        <Video className="w-4 h-4" />
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------- */
/* Features Section                                                            */
/* --------------------------------------------------------------------------- */
export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="features" ref={ref} className="ocean-bg pt-20 md:pt-24 pb-24 relative overflow-hidden">
      {/* Different shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/10 via-[#00172B]/25 to-[#002B4C]/50"></div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">
            Features
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Automate every step of candidate screening with intelligent AI
          </p>
        </motion.div>

        {/* Glass card grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 grid-flow-dense">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              className={[
                f.large ? "col-span-2 row-span-2" : "",
                f.wide ? "col-span-2 md:col-span-4" : "",
              ].join(" ")}
            >
              <div className="h-full p-6 bg-white/5 backdrop-blur-lg border border-white/15 rounded-3xl shadow-lg flex flex-col">
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center">
                    {f.title === "AI Sales Rep" ? (
                      <div
                        className="w-5 h-5 bg-[#3A92CC]"
                        style={{
                          WebkitMaskImage: "url(/logo.svg)",
                          maskImage: "url(/logo.svg)",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                        }}
                        aria-label="AI Sales Rep"
                        role="img"
                      />
                    ) : f.title === "Human-Like Conversation" ? (
                      <img
                        src="/human.png"
                        alt="Human-Like Conversation"
                        className="h-5 w-5 object-contain"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = "/placeholder-user.jpg"
                        }}
                      />
                    ) : f.title === "Smart Objection Handling" ? (
                      <img src="/objection.svg" alt="Smart Objection Handling" className="h-5 w-5 object-contain" />
                    ) : f.title === "Instant Deck & Doc Sharing" ? (
                      <img src="/deck-doc.svg" alt="Instant Deck & Doc Sharing" className="h-5 w-5 object-contain" />
                    ) : f.title === "Auto Notes + CRM Sync" ? (
                      <img src="/notes-crm.svg" alt="Auto Notes + CRM Sync" className="h-5 w-5 object-contain" />
                    ) : (
                      <f.icon className="h-5 w-5 text-white" />
                    )}
                  </div>
                </div>

                {/* Text */}
                <h3
                  className={`${
                    f.large ? "text-xl" : "text-sm"
                  } font-semibold text-white mb-2`}
                >
                  {f.title}
                </h3>
                <p
                  className={`${
                    f.large ? "text-sm" : "text-xs"
                  } text-white/70 leading-relaxed flex-1`}
                >
                  {f.description}
                </p>

                {/* Meet mock-up only in the big card */}
                {f.large && (
                  <img
                    src="/ill2.png"
                    alt="AI Sales Illustration"
                    className="mt-auto w-full object-contain"
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
