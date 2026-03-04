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
