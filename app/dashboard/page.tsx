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
