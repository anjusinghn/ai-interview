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
