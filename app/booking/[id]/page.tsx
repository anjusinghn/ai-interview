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
                      <DollarSign className="w-6 h-6 text-white/70" />
                      <div>
                        <div className="text-xs text-white/60 uppercase tracking-wider">Salary Range</div>
                        <div className="text-white font-medium text-lg">
                          {jobData.salaryMin && `$${parseInt(jobData.salaryMin).toLocaleString()}`}
                          {jobData.salaryMin && jobData.salaryMax && " - "}
                          {jobData.salaryMax && `$${parseInt(jobData.salaryMax).toLocaleString()}`}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Summary */}
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-lg font-medium text-white mb-3">About the Role</h4>
                    <div className="text-white/70 text-sm leading-relaxed space-y-2">
                      {jobData.summary.split('\n').map((point, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{point.replace('• ', '')}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  {jobData.responsibilities.length > 0 && (
                    <div className="border-t border-white/10 pt-6">
                      <h4 className="text-lg font-medium text-white mb-3">Key Responsibilities</h4>
                      <div className="space-y-2">
                        {jobData.responsibilities.map((responsibility, index) => (
                          <div key={index} className="flex items-start gap-2 text-white/70 text-sm">
                            <span className="text-blue-400 mt-0.5">•</span>
                            <span>{responsibility}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Right Column: Booking Interface */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:sticky lg:top-8 h-fit"
              >
                <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl overflow-hidden">
                  {/* Calendar Section */}
                  <div className="p-6 md:p-8 space-y-6">
                    <div>
                      <h4 className="text-sm font-medium text-white mb-4 uppercase tracking-wider">Select a date</h4>
                      
                      {/* Month Navigation */}
                      <div className="flex items-center justify-between mb-6">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={handlePreviousMonth}
                          className="text-white/80 hover:text-white hover:bg-white/10"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </Button>
                        <span className="text-white font-medium text-lg">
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
                      <div className="flex justify-center">
                        <div className="[&_.rdp]:w-full [&_.rdp-month]:w-full [&_.rdp-weekdays]:grid [&_.rdp-weekdays]:grid-cols-7 [&_.rdp-week]:grid [&_.rdp-week]:grid-cols-7 [&_.rdp-day]:aspect-square w-full max-w-md">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            month={currentMonth}
                            onMonthChange={setCurrentMonth}
                            disabled={(date) => date < new Date()}
                            className="rounded-lg bg-white/5 border border-white/10 text-white mx-auto"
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
                            cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-white/15 rounded-lg",
                            day: "h-full w-full p-0 font-normal rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors",
                            day_selected: "bg-white/20 text-white hover:bg-white/25 hover:text-white focus:bg-white/20 focus:text-white",
                            day_today: "bg-white/10 text-white font-medium",
                            day_outside: "text-white/30 opacity-50",
                            day_disabled: "text-white/20 opacity-30 hover:bg-transparent",
                            day_hidden: "invisible",
                            }}
                          />
                        </div>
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
                                  ? "bg-white/20 text-white border-white/30"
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
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-2">
                          <div className="text-xs text-white/60 uppercase tracking-wider">Selected slot</div>
                          <div className="text-white font-medium text-lg">
                            {format(selectedDate, "EEEE, MMMM d, yyyy")}
                          </div>
                          <div className="text-white/80">{selectedTime}</div>
                        </div>

                        <Button
                          onClick={handleBooking}
                          className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-6 text-lg"
                        >
                          Confirm Booking
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          // Success State
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="max-w-2xl mx-auto mt-20"
          >
            <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-8 md:p-12 text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                <h2 className="text-3xl md:text-4xl font-light text-white">
                  Interview Scheduled!
                </h2>
                
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-3">
                  <p className="text-white/90 text-lg">
                    Your interview is scheduled at
                  </p>
                  <div className="text-2xl md:text-3xl font-medium text-white">
                    {selectedDate && format(selectedDate, "MMMM d, yyyy")}
                  </div>
                  <div className="text-xl md:text-2xl text-white/80">
                    {selectedTime}
                  </div>
                </div>

                <p className="text-2xl font-light text-white mt-6">
                  Good luck! 🎉
                </p>

                <p className="text-white/60 text-sm mt-4">
                  A confirmation email has been sent to your inbox with all the details.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  onClick={() => {
                    setIsBooked(false)
                    setSelectedDate(undefined)
                    setSelectedTime(undefined)
                  }}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 mt-4"
                >
                  Schedule Another Interview
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
