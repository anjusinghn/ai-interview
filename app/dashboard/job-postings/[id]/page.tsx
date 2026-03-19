"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar as CalendarIcon, Clock, MapPin, Briefcase, DollarSign, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import Link from "next/link"
import { format, addMonths, startOfMonth } from "date-fns"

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
  interviewDuration: number // in minutes
}

export default async function JobBookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>()
  const [currentMonth, setCurrentMonth] = useState(new Date())

  // Mock job data - replace with API call
  const jobData: JobPosting = {
    id,
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote",
    employmentType: "Full-time",
    experienceLevel: "Senior",
    salaryMin: "100000",
    salaryMax: "150000",
    summary: "We're looking for an experienced Frontend Developer to join our engineering team. You'll be working on cutting-edge web applications using modern technologies.",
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
      const formattedDate = format(selectedDate, "MMMM dd, yyyy")
      alert(`Interview scheduled for ${formattedDate} at ${selectedTime}`)
      // Here you would typically make an API call to book the slot
    }
  }

  const handlePreviousMonth = () => {
    setCurrentMonth(prev => addMonths(prev, -1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/job-postings">
          <Button variant="ghost" size="icon" className="text-white/80 hover:text-white hover:bg-white/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white">Book Interview</h1>
          <p className="text-white/70 text-sm mt-1">Select a date and time for your interview</p>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Column: Job Details */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 shadow-2xl space-y-6"
          >
            {/* Job Title */}
            <div>
              <h2 className="text-3xl font-light text-white mb-3">
                {jobData.title}
              </h2>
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
                <span>•</span>
                <span className="capitalize">{jobData.experienceLevel}</span>
              </div>
            </div>

            {/* Salary */}
            {(jobData.salaryMin || jobData.salaryMax) && (
              <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 border border-white/10">
                <DollarSign className="w-5 h-5 text-green-400" />
                <div>
                  <div className="text-xs text-white/60 uppercase tracking-wider">Salary Range</div>
                  <div className="text-white font-medium">
                    {jobData.salaryMin && `$${parseInt(jobData.salaryMin).toLocaleString()}`}
                    {jobData.salaryMin && jobData.salaryMax && " - "}
                    {jobData.salaryMax && `$${parseInt(jobData.salaryMax).toLocaleString()}`}
                  </div>
                </div>
              </div>
            )}

            {/* Interview Duration */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <Clock className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-xs text-white/60 uppercase tracking-wider">Interview Duration</div>
                <div className="text-white font-medium">{jobData.interviewDuration} minutes</div>
              </div>
            </div>

            {/* Summary */}
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-medium text-white mb-3">About the Role</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {jobData.summary}
              </p>
            </div>

            {/* Responsibilities */}
            {jobData.responsibilities.length > 0 && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-medium text-white mb-3">Responsibilities</h3>
                <ul className="space-y-2">
                  {jobData.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/70 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Required Skills */}
            {jobData.requiredSkills.length > 0 && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-medium text-white mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {jobData.requiredSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 text-sm border border-blue-500/30 font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Preferred Skills */}
            {jobData.preferredSkills.length > 0 && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-medium text-white mb-3">Preferred Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {jobData.preferredSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 text-sm border border-white/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {jobData.education && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-medium text-white mb-3">Education</h3>
                <p className="text-white/70 text-sm">{jobData.education}</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Right Column: Booking Interface */}
        <div className="lg:sticky lg:top-6 h-fit">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white">{jobData.interviewDuration} minute interview</h3>
                  <p className="text-sm text-white/60">with {jobData.department} team</p>
                </div>
              </div>
            </div>

            {/* Calendar Section */}
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-sm font-medium text-white mb-4 uppercase tracking-wider">Select a date</h4>
                
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePreviousMonth}
                    className="text-white/80 hover:text-white hover:bg-white/10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <span className="text-white font-medium">
                    {format(currentMonth, "MMMM yyyy")}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleNextMonth}
                    className="text-white/80 hover:text-white hover:bg-white/10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>

                {/* Calendar */}
                <div className="[&_.rdp]:w-full [&_.rdp-month]:w-full [&_.rdp-weekdays]:grid [&_.rdp-weekdays]:grid-cols-7 [&_.rdp-week]:grid [&_.rdp-week]:grid-cols-7 [&_.rdp-day]:aspect-square">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    disabled={(date) => date < new Date()}
                    className="rounded-lg bg-white/5 border border-white/10 text-white"
                    classNames={{
                      months: "flex flex-col w-full",
                      month: "w-full",
                      caption: "hidden",
                      caption_label: "text-white text-sm font-medium",
                      nav: "flex items-center gap-1",
                      nav_button: "h-8 w-8 bg-transparent p-0 text-white/60 hover:text-white hover:bg-white/10 rounded-md",
                      table: "w-full border-collapse",
                      head_row: "grid grid-cols-7 gap-1",
                      head_cell: "text-white/50 rounded-md w-full font-normal text-xs uppercase tracking-wider py-2",
                      row: "grid grid-cols-7 gap-1 mt-1",
                      cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-blue-500/20 rounded-lg",
                      day: "h-full w-full p-0 font-normal rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors",
                      day_selected: "bg-blue-500 text-white hover:bg-blue-600 hover:text-white focus:bg-blue-500 focus:text-white",
                      day_today: "bg-white/10 text-white font-medium",
                      day_outside: "text-white/30 opacity-50",
                      day_disabled: "text-white/20 opacity-30 hover:bg-transparent",
                      day_hidden: "invisible",
                    }}
                  />
                </div>
              </div>

              {/* Time Slots Section */}
              {selectedDate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="border-t border-white/10 pt-6"
                >
                  <h4 className="text-sm font-medium text-white mb-4 uppercase tracking-wider">
                    Available times for {format(selectedDate, "EEEE, MMMM d")}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                    {availableTimeSlots.map((slot, index) => (
                      <button
                        key={index}
                        onClick={() => slot.available && setSelectedTime(slot.time)}
                        disabled={!slot.available}
                        className={`
                          p-3 rounded-lg text-sm font-medium transition-all border
                          ${selectedTime === slot.time
                            ? "bg-blue-500 text-white border-blue-400 shadow-lg"
                            : slot.available
                            ? "bg-white/5 text-white border-white/20 hover:bg-white/10 hover:border-white/30"
                            : "bg-white/5 text-white/30 border-white/10 cursor-not-allowed opacity-50"
                          }
                        `}
                      >
                        <Clock className="w-4 h-4 inline-block mr-1.5" />
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Booking Summary */}
              {selectedDate && selectedTime && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-t border-white/10 pt-6 space-y-4"
                >
                  <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-lg p-4 space-y-2">
                    <div className="text-xs text-white/60 uppercase tracking-wider">Selected slot</div>
                    <div className="text-white font-medium">
                      {format(selectedDate, "EEEE, MMMM d, yyyy")}
                    </div>
                    <div className="text-white/80 text-sm">{selectedTime}</div>
                  </div>

                  <Button
                    onClick={handleBooking}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-6 text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5"
                  >
                    Confirm Booking
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  )
}
