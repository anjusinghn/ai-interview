"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface JobPosting {
  id: string
  title: string
  department: string
  location: string
  employmentType: string
  experienceLevel: string
  createdAt: string
  status: "draft" | "published"
}

export default function JobPostingsPage() {
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([])

  // Mock data for demonstration
  const mockData: JobPosting[] = [
    {
      id: "demo-1",
      title: "Senior Frontend Developer (Demo)",
      department: "Engineering",
      location: "Remote",
      employmentType: "Full-time",
      experienceLevel: "Senior",
      createdAt: new Date().toISOString(),
      status: "published"
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white">Job Postings</h1>
          <p className="text-white/70 text-sm mt-1">Create and manage your job postings</p>
        </div>
        <Link href="/dashboard/job-postings/create">
          <Button className="font-semibold transition-all hover:-translate-y-0.5">
            <Plus className="w-4 h-4 mr-2" />
            Create Job Posting
          </Button>
        </Link>
      </div>

      {/* Job Postings List */}
      {mockData.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-12 text-center shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 grid place-items-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-white/60" />
          </div>
          <h3 className="text-xl font-light text-white mb-2">No job postings yet</h3>
          <p className="text-white/60 mb-6 max-w-md mx-auto">
            Create your first job posting to begin screening candidates!
          </p>
          <Link href="/dashboard/job-postings/create">
            <Button className="font-semibold">
