"use client"

import { motion } from "framer-motion"
import { Briefcase, MapPin, Clock, DollarSign, Users, Building2, Calendar, ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface JobPosting {
  id: string
  title: string
  department: string
  location: string
  employmentType: string
  experienceLevel: string
  salaryMin?: string
  salaryMax?: string
  summary: string
  responsibilities: string[]
  requiredSkills: string[]
  preferredSkills: string[]
  education?: string
  companyName: string
  companyLogo?: string
  interviewDuration: number
  benefits?: string[]
  teamSize?: string
}

export default async function JobPostingViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // Mock job data - replace with API call
  const jobData: JobPosting = {
    id,
    title: "Senior Frontend Developer",
    companyName: "TechCorp Inc.",
    department: "Engineering",
    location: "Remote",
    employmentType: "Full-time",
    experienceLevel: "Senior",
    salaryMin: "100000",
    salaryMax: "150000",
    summary: "We're looking for an experienced Frontend Developer to join our engineering team. You'll be working on cutting-edge web applications using modern technologies and collaborating with a talented team of designers and engineers.",
    responsibilities: [
      "Build responsive and performant web applications using React and Next.js",
      "Collaborate with designers and backend developers to create seamless user experiences",
      "Write clean, maintainable, and well-documented code",
      "Participate in code reviews and contribute to technical discussions",
      "Mentor junior developers and share knowledge with the team",
      "Stay up-to-date with the latest frontend technologies and best practices"
    ],
    requiredSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Git", "REST APIs"],
    preferredSkills: ["Node.js", "GraphQL", "Testing Libraries", "CI/CD", "Docker"],
    education: "Bachelor's in Computer Science or equivalent experience",
    interviewDuration: 30,
    benefits: [
      "Competitive salary and equity",
      "Health, dental, and vision insurance",
      "Flexible work hours",
      "Remote work options",
      "Professional development budget",
      "Unlimited PTO"
    ],
    teamSize: "15-20 engineers"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001529] via-[#00172B] to-[#001529]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
