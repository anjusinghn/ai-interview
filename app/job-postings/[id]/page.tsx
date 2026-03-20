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
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Interview
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Salary Card */}
            {(jobData.salaryMin || jobData.salaryMax) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl border border-white/20 bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-400/30 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider mb-1">Salary Range</div>
                    <div className="text-2xl font-semibold text-white">
                      {jobData.salaryMin && `$${parseInt(jobData.salaryMin).toLocaleString()}`}
                      {jobData.salaryMin && jobData.salaryMax && " - "}
                      {jobData.salaryMax && `$${parseInt(jobData.salaryMax).toLocaleString()}`}
                    </div>
                    <p className="text-xs text-white/60 mt-1">Per year</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* About the Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 shadow-xl"
            >
              <h2 className="text-2xl font-light text-white mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                </div>
                About the Role
              </h2>
              <p className="text-white/80 leading-relaxed text-lg">
                {jobData.summary}
              </p>
            </motion.div>

            {/* Responsibilities */}
            {jobData.responsibilities.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 shadow-xl"
              >
                <h2 className="text-2xl font-light text-white mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  </div>
                  Key Responsibilities
                </h2>
                <ul className="space-y-4">
                  {jobData.responsibilities.map((resp, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-start gap-3 text-white/80 text-base"
                    >
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                      </div>
                      <span className="leading-relaxed">{resp}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Required Skills */}
            {jobData.requiredSkills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 shadow-xl"
              >
                <h2 className="text-2xl font-light text-white mb-6">Required Skills</h2>
                <div className="flex flex-wrap gap-3">
                  {jobData.requiredSkills.map((skill, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.05 }}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300 text-sm border border-blue-500/30 font-medium hover:scale-105 transition-transform cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Preferred Skills */}
            {jobData.preferredSkills.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 shadow-xl"
              >
                <h2 className="text-2xl font-light text-white mb-6">Nice to Have</h2>
                <div className="flex flex-wrap gap-3">
                  {jobData.preferredSkills.map((skill, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.05 }}
                      className="px-4 py-2.5 rounded-xl bg-white/10 text-white/70 text-sm border border-white/20 font-medium hover:bg-white/15 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
            {/* Quick Apply Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl sticky top-8"
            >
              <h3 className="text-xl font-medium text-white mb-4">Ready to Apply?</h3>
              <p className="text-white/70 text-sm mb-6">
                Schedule an interview with our team and take the next step in your career.
              </p>
              <Link href={`/booking/${jobData.id}`}>
                <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-6 text-base shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Interview
                </Button>
              </Link>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-xs text-white/60">Interview Duration</div>
                    <div className="text-white text-sm font-medium">{jobData.interviewDuration} minutes</div>
                  </div>
                </div>
                {jobData.teamSize && (
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-purple-400" />
                    <div>
                      <div className="text-xs text-white/60">Team Size</div>
                      <div className="text-white text-sm font-medium">{jobData.teamSize}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Benefits */}
            {jobData.benefits && jobData.benefits.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 }}
                className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl"
              >
                <h3 className="text-xl font-medium text-white mb-4">Benefits & Perks</h3>
                <ul className="space-y-3">
                  {jobData.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Education */}
            {jobData.education && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-xl"
              >
                <h3 className="text-xl font-medium text-white mb-3">Education</h3>
                <p className="text-white/70 text-sm">{jobData.education}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="rounded-2xl border border-white/20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl p-8 md:p-12 shadow-xl text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
            Interested in this position?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Take the first step towards joining our team. Schedule your interview today.
          </p>
          <Link href={`/booking/${jobData.id}`}>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-10 py-6 text-lg shadow-2xl hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5">
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Your Interview
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
