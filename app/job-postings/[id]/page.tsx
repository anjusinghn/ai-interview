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
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Company Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">{jobData.companyName}</h3>
              <p className="text-white/60 text-sm">We're hiring!</p>
            </div>
          </motion.div>

          {/* Job Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 text-sm font-medium uppercase tracking-wider">Featured Position</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">
              {jobData.title}
            </h1>
          </motion.div>

          {/* Job Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Briefcase className="w-4 h-4 text-blue-400" />
              <span className="text-white text-sm">{jobData.department}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <MapPin className="w-4 h-4 text-green-400" />
              <span className="text-white text-sm capitalize">{jobData.location}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Clock className="w-4 h-4 text-purple-400" />
              <span className="text-white text-sm capitalize">{jobData.employmentType}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Users className="w-4 h-4 text-orange-400" />
              <span className="text-white text-sm capitalize">{jobData.experienceLevel} Level</span>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href={`/booking/${jobData.id}`} className="flex-1 sm:flex-none">
              <Button className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-8 py-6 text-lg shadow-2xl hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5">
