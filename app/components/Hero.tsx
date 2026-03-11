"use client"

import { motion } from "framer-motion"
import { Rocket } from "lucide-react"

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    color: `rgba(15,23,42,${0.1 + i * 0.03})`,
    width: 0.4 + i * 0.02,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full text-blue-800" viewBox="0 0 696 316" fill="none">
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={typeof window !== 'undefined' && window.innerWidth < 768 ? path.width * 1.5 : path.width}
            strokeOpacity={0.05 + path.id * 0.015}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.15, 0.3, 0.15],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  )
}

export default function Hero() {
  const words = "Your AI Recruiter That Works 24/7".split(" ")

  const openCalendly = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({
        url: 'https://calendly.com/rishivhavle21/15-mins-demo'
      });
    }
  };

  

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            className="mb-6 inline-block"
          >
            <motion.span
              initial={{ clipPath: "inset(0 50% 0 50% round 999px)" }}
              animate={{ clipPath: "inset(0 0% 0 0% round 999px)" }}
              transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
              className="inline-block bg-white/10 backdrop-blur-sm border border-yellow-400/40 text-white/90 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-semibold relative overflow-hidden"
            >
              {/* animated wave theme inside pill */}
              <svg viewBox="0 0 420 60" className="pointer-events-none absolute inset-0 opacity-40">
                <defs>
                  <linearGradient id="tagWave1" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                    <stop offset="100%" stopColor="rgba(147,197,253,0.35)" />
                  </linearGradient>
                  <linearGradient id="tagWave2" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.35)" />
                    <stop offset="100%" stopColor="rgba(147,197,253,0.22)" />
                  </linearGradient>
                  <clipPath id="pillClip"><rect x="0" y="0" rx="999" ry="999" width="100%" height="100%"/></clipPath>
                </defs>
                <g clipPath="url(#pillClip)">
                  <motion.path d="M0,32 C30,20 60,44 90,32 C120,20 150,44 180,32 C210,20 240,44 270,32 C300,20 330,44 360,32 C390,20 420,44 450,32 L450,60 L0,60 Z" fill="url(#tagWave1)" initial={{ x: 0 }} animate={{ x: [-40, 0, -40] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
                  <motion.path d="M0,40 C30,28 60,52 90,40 C120,28 150,52 180,40 C210,28 240,52 270,40 C300,28 330,52 360,40 C390,28 420,52 450,40 L450,60 L0,60 Z" fill="url(#tagWave2)" initial={{ x: 0 }} animate={{ x: [0, 40, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
                </g>
              </svg>
              <span className="relative z-10">
                The <span className="text-yellow-400">smartest</span> way to screen candidates
              </span>
            </motion.span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-8 tracking-tight">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-3 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-white"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-gray-900 mb-12 max-w-4xl mx-auto font-light tracking-tight leading-relaxed"
          >
            Your intelligent hiring companion that automates recruitment end-to-end. Companies can post jobs or upload applicants—our AI handles scheduling, conducts natural interviews, and delivers ranked hiring recommendations with your company branding.
          </motion.p>

          {/* Badge below subheading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-sm text-sm font-medium mb-8"
            style={{
              background:
                "linear-gradient(180deg, rgba(59,130,246,0.18), rgba(59,130,246,0.10))",
              borderColor: "rgba(59,130,246,0.35)",
              color: "#E0F2FE",
              boxShadow: "0 0 0 1px rgba(59,130,246,0.25) inset, 0 6px 18px rgba(59,130,246,0.15)",
            }}
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#3B82F6] text-white text-[10px] font-bold">
              AI
            </span>
            Powered by advanced voice & conversational AI
            <Rocket className="w-4 h-4 opacity-90" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center w-full max-w-xl mx-auto px-4"
          >
            
            <button
              className="bg-[#00172B] border border-white/40 text-white px-4 py-3 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#00172B]/90 rounded-lg w-full sm:flex-1 sm:max-w-[200px]"
              onClick={openCalendly}
            >
              Book Demo
            </button>
            <a
              href="/onboard"
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-4 py-3 text-sm rounded-full hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-200 w-full sm:flex-1 sm:max-w-[200px] text-center"
            >
              Get Started
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
