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
