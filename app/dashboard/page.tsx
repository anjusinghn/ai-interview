"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { CheckCircle2, Circle, ArrowRight, Briefcase, FileText, Users, Link as LinkIcon, Calendar, Award, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAppStore } from "@/store/appStore"

type Profile = {
  companyName?: string
  fullName?: string
  email?: string
}

interface TimelineStep {
  id: string
  title: string
  description: string
  icon: any
  completed: boolean
  subSteps: Array<{
    title: string
    description: string
    completed: boolean
  }>
  action: {
    label: string
    href: string
  }
}

export default function DashboardPage() {
  const router = useRouter()
  const profile = useAppStore(s => s.profile)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!profile || (!profile.fullName && !profile.email && !profile.companyName)) {
        const p = localStorage.getItem("sl_profile")
        if (!p) {
          router.replace("/onboard")
          return
        }
      }
      setHydrated(true)
    }
  }, [router, profile])

  // Timeline steps for onboarding
  const timelineSteps: TimelineStep[] = [
    {
      id: "1",
      title: "Create Your First Job Posting",
      description: "Define the role you're hiring for with detailed requirements",
      icon: Briefcase,
      completed: false, // This would come from API/localStorage
      subSteps: [
        {
          title: "Basics",
          description: "Add job title, department, location, and employment details",
          completed: false
        },
        {
          title: "Job Description",
          description: "Define responsibilities, skills, and qualifications",
          completed: false
        }
      ],
      action: {
        label: "Create Job Posting",
        href: "/dashboard/job-postings/create"
      }
    },
    {
      id: "2",
      title: "Create Your First Screening",
      description: "Set up candidate evaluation process for your job posting",
      icon: Users,
      completed: false,
      subSteps: [
        {
          title: "Link to Job Posting",
          description: "Connect screening to your job opening",
          completed: false
        },
        {
          title: "Invite Candidates",
          description: "Upload candidate list via CSV and send invitations",
          completed: false
        }
      ],
      action: {
        label: "Create Screening",
        href: "/dashboard/screenings"
      }
    }
  ]

  if (!hydrated) return null

  return (
    <div className="space-y-6">
      {/* Welcome card with ocean wave effect */}
      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 md:p-7 shadow-2xl">
        {/* Animated ocean waves background clipped to card */}
          <svg
            viewBox="0 0 720 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
          >
            <defs>
              <linearGradient id="dashWave1" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.35)" />
              </linearGradient>
              <linearGradient id="dashWave2" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="rgba(59,130,246,0.35)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.22)" />
              </linearGradient>
              <clipPath id="dashCardClip"><rect x="0" y="0" rx="16" ry="16" width="100%" height="100%"/></clipPath>
              {/* Soft horizontal fade to avoid hard vertical edges */}
              <linearGradient id="dashFadeH" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="10%" stopColor="white" stopOpacity="1" />
                <stop offset="90%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id="dashMaskH">
                <rect x="0" y="0" width="100%" height="100%" fill="url(#dashFadeH)" />
              </mask>
              {/* Tiny blur to soften wave edges */}
              <filter id="dashBlur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" />
              </filter>
            </defs>
            <g clipPath="url(#dashCardClip)" mask="url(#dashMaskH)" filter="url(#dashBlur)">
              {/* Top layer */}
              <motion.path
                d="M0,20 C60,-5 120,45 180,20 C240,-5 300,45 360,20 C420,-5 480,45 540,20 C600,-5 660,45 720,20 L720,160 L0,160 Z"
                fill="url(#dashWave1)"
                initial={{ x: 0 }}
                animate={{ x: [-80, 0, -80] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.55}
              />
              <motion.path
                d="M0,36 C60,10 120,60 180,36 C240,10 300,60 360,36 C420,10 480,60 540,36 C600,10 660,60 720,36 L720,160 L0,160 Z"
                fill="url(#dashWave2)"
                initial={{ x: 0 }}
                animate={{ x: [0, 80, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.5}
              />

              {/* Middle layer */}
              <motion.path
                d="M0,80 C60,55 120,105 180,80 C240,55 300,105 360,80 C420,55 480,105 540,80 C600,55 660,105 720,80 L720,160 L0,160 Z"
                fill="url(#dashWave1)"
                initial={{ x: 0 }}
                animate={{ x: [-60, 0, -60] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.5}
              />
              <motion.path
                d="M0,98 C60,73 120,123 180,98 C240,73 300,123 360,98 C420,73 480,123 540,98 C600,73 660,123 720,98 L720,160 L0,160 Z"
                fill="url(#dashWave2)"
                initial={{ x: 0 }}
                animate={{ x: [0, 60, 0] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.45}
              />

              {/* Bottom layer */}
              <motion.path
                d="M0,130 C60,105 120,155 180,130 C240,105 300,155 360,130 C420,105 480,155 540,130 C600,105 660,155 720,130 L720,160 L0,160 Z"
                fill="url(#dashWave1)"
                initial={{ x: 0 }}
                animate={{ x: [-40, 0, -40] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.4}
              />
              <motion.path
                d="M0,146 C60,121 120,160 180,146 C240,121 300,160 360,146 C420,121 480,160 540,146 C600,121 660,160 720,146 L720,160 L0,160 Z"
                fill="url(#dashWave2)"
                initial={{ x: 0 }}
                animate={{ x: [0, 40, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                opacity={0.35}
              />
            </g>
          </svg>

          {/* Edge fade overlay (soften right corner and sides) */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                // Radial fade at top-right + gentle right-edge linear fade
                "radial-gradient(60% 60% at 100% 0%, rgba(0,23,43,0.9) 0%, rgba(0,23,43,0.6) 40%, rgba(0,23,43,0.2) 60%, rgba(0,23,43,0) 75%), " +
                "linear-gradient(90deg, rgba(0,23,43,0) 0%, rgba(0,23,43,0.25) 85%, rgba(0,23,43,0.55) 95%, rgba(0,23,43,0.75) 100%)",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-light mb-1 tracking-tight">
              Welcome{profile.fullName ? `, ${profile.fullName}` : " to Saleslift"}
            </h2>
            {profile.companyName && (
              <p className="text-white/75 text-sm">Workspace: {profile.companyName}</p>
            )}
          </div>
        </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-lg border-2 flex items-center justify-center"
              style={{ borderColor: "#3B82F6", backgroundColor: "#3B82F620" }}
            >
              <Briefcase className="w-6 h-6" style={{ color: "#3B82F6" }} />
            </div>
          </div>
          <p className="text-white/70 text-sm mb-1">Active Job Postings</p>
          <p className="text-3xl font-light text-white">1</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-lg border-2 flex items-center justify-center"
              style={{ borderColor: "#8B5CF6", backgroundColor: "#8B5CF620" }}
            >
              <Calendar className="w-6 h-6" style={{ color: "#8B5CF6" }} />
            </div>
          </div>
          <p className="text-white/70 text-sm mb-1">Screenings in Progress</p>
          <p className="text-3xl font-light text-white">1</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-lg border-2 flex items-center justify-center"
              style={{ borderColor: "#10B981", backgroundColor: "#10B98120" }}
            >
              <Users className="w-6 h-6" style={{ color: "#10B981" }} />
            </div>
          </div>
          <p className="text-white/70 text-sm mb-1">Total Candidates</p>
          <p className="text-3xl font-light text-white">50</p>
        </motion.div>
      </div>

      {/* Getting Started Timeline */}
      <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
        <h2 className="text-2xl font-light text-white mb-2">Getting Started</h2>
        <p className="text-white/70 text-sm mb-8">Follow these steps to set up your screening process</p>

        {/* Timeline */}
        <div className="space-y-8">
          {timelineSteps.map((step, index) => {
            const Icon = step.icon
            const isLast = index === timelineSteps.length - 1

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline connector */}
                {!isLast && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-gradient-to-b from-blue-400/30 to-transparent" />
                )}

                {/* Step card */}
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full border-2 ${
                    step.completed 
                      ? 'bg-green-400/20 border-green-400' 
                      : 'bg-blue-400/10 border-blue-400/50'
                  } flex items-center justify-center`}>
                    {step.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    ) : (
                      <Icon className="w-6 h-6 text-blue-400" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <h3 className="text-xl font-medium text-white mb-1">{step.title}</h3>
                    <p className="text-white/70 text-sm mb-4">{step.description}</p>

                    {/* Sub-steps */}
                    <div className="space-y-2 mb-4">
                      {step.subSteps.map((subStep, subIndex) => (
                        <motion.div
                          key={subIndex}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 + subIndex * 0.05 + 0.2 }}
                          className="flex items-start gap-2 text-sm"
                        >
                          {subStep.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-white/40 mt-0.5 flex-shrink-0" />
                          )}
                          <div>
                            <div className={`font-medium ${subStep.completed ? 'text-white' : 'text-white/90'}`}>
                              {subStep.title}
                            </div>
                            <div className="text-white/60 text-xs mt-0.5">{subStep.description}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action button */}
                    <Link href={step.action.href}>
                      <Button className="font-medium transition-all hover:-translate-y-0.5 hover:shadow-blue-500/25">
                        {step.action.label}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
