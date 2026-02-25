"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar as CalendarIcon, Clock, MapPin, Briefcase, DollarSign, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { format, addMonths } from "date-fns"

interface TimeSlot {
  time: string
  available: boolean
}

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
  companyLogo?: string
  companyName: string
  interviewDuration: number // in minutes
}

export default function BookingPage() {
  const { id } = useParams<{ id: string }>()
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [isBooked, setIsBooked] = useState(false)

  // Mock job data - replace with API call
  const jobData: JobPosting = {
    id,
    title: "Senior Frontend Developer",
    companyName: "Demo Inc.",
    department: "Engineering",
    location: "Remote",
    employmentType: "Full-time",
    experienceLevel: "Senior",
    salaryMin: "100000",
    salaryMax: "150000",
    summary: "• Lead the development of complex frontend architectures for high-performance web applications\n• Collaborate closely with design, backend, and product teams to deliver exceptional user experiences\n• Implement best practices for performance optimization and scalable frontend solutions\n• Mentor junior developers and contribute to the technical direction of our frontend infrastructure\n• Work with cutting-edge technologies and stay current with industry trends\n• Participate in code reviews, technical discussions, and architectural decisions\n• Build and maintain applications that serve millions of users worldwide\n• Solve challenging technical problems and make significant impact on product success",
    responsibilities: [
      "Build responsive and performant web applications",
      "Collaborate with designers and backend developers",
      "Write clean, maintainable code",
      "Participate in code reviews and technical discussions",
      "Mentor junior developers"
    ],
    requiredSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Git"],
    preferredSkills: ["Node.js", "GraphQL", "Testing Libraries"],
    education: "Bachelor's in Computer Science or equivalent experience",
    interviewDuration: 30
  }

  // Mock available time slots - replace with API call
  const availableTimeSlots: TimeSlot[] = [
    { time: "09:00 AM", available: true },
    { time: "10:00 AM", available: true },
    { time: "11:00 AM", available: false },
    { time: "12:00 PM", available: true },
    { time: "01:00 PM", available: false },
    { time: "02:00 PM", available: true },
    { time: "03:00 PM", available: true },
    { time: "04:00 PM", available: true },
    { time: "05:00 PM", available: false },
  ]

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      setIsBooked(true)
      // API call to book the slot would go here
    }
  }

  const handlePreviousMonth = () => {
    setCurrentMonth(prev => addMonths(prev, -1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1))
  }

  return (
    <div className="min-h-screen bg-[#00172B] p-4 md:p-8">
      <AnimatePresence mode="wait">
        {!isBooked ? (
          <motion.div
            key="booking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-7xl mx-auto"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4"
              >
                Schedule Your Interview
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/70 text-lg"
              >
                Select a date and time that works best for you
              </motion.p>
            </div>

            {/* 2-Column Layout */}
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
              {/* Left Column: Job Details */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 md:p-8 space-y-6">
                  {/* Company Header */}
                  <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 flex items-center justify-center">
                      <span className="text-2xl font-bold text-blue-400">A</span>
                    </div>
                    <div>
                      <h2 className="text-2xl font-medium text-white">{jobData.companyName}</h2>
                      <p className="text-white/60">Invites you to interview</p>
                    </div>
                  </div>

                  {/* Job Title */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light text-white mb-3">
                      {jobData.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4" />
                        <span>{jobData.department}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span className="capitalize">{jobData.location}</span>
                      </div>
                      <span>•</span>
                      <span className="capitalize">{jobData.employmentType}</span>
                    </div>
                  </div>

                  {/* Interview Duration */}
                  <div className="flex items-center gap-3 px-4 py-4 rounded-xl bg-white/5 border border-white/10">
                    <Clock className="w-6 h-6 text-white/70" />
                    <div>
                      <div className="text-xs text-white/60 uppercase tracking-wider">Interview Duration</div>
                      <div className="text-white font-medium text-lg">{jobData.interviewDuration} minutes</div>
                    </div>
                  </div>

                  {/* Salary */}
                  {(jobData.salaryMin || jobData.salaryMax) && (
                    <div className="flex items-center gap-3 px-4 py-4 rounded-xl bg-white/5 border border-white/10">
