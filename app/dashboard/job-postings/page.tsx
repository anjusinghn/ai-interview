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
              <Plus className="w-4 h-4 mr-2" />
              Create Job Posting
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid gap-4">
          {mockData.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 hover:bg-white/5 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-medium text-white">{job.title}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${
                        job.status === "published"
                          ? "bg-green-400/10 border-green-400/20 text-green-400"
                          : "bg-yellow-400/10 border-yellow-400/20 text-yellow-400"
                      }`}
                    >
                      {job.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                    <span>{job.department}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                    <span>•</span>
                    <span>{job.employmentType}</span>
                    <span>•</span>
                    <span>{job.experienceLevel}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/booking/${job.id}`} target="_blank">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/80 hover:text-white hover:bg-white/10"
                    >
                      View
                    </Button>
                  </Link>
                  <Link href={`/dashboard/job-postings/${job.id}/edit`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/80 hover:text-white hover:bg-white/10"
                    >
                      Edit
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
