"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Save, Upload, X, Calendar as CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { TagInput } from "@/components/ui/tag-input"
import Link from "next/link"
import { format } from "date-fns"

interface JobPostingData {
  title: string
  department: string
  location: string
  employmentType: string
  experienceLevel: string
  salaryMin: string
  salaryMax: string
  summary: string
  responsibilities: string[]
  requiredSkills: string[]
  preferredSkills: string[]
  education: string
  companyLogo: string | null
  interviewDuration: string
}

type TabType = "basics" | "description" | "slots"

export default function EditJobPostingPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  
  const mockJobData: JobPostingData = {
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "remote",
    employmentType: "full-time",
    experienceLevel: "senior",
    salaryMin: "100000",
    salaryMax: "150000",
    companyName: "Demo Inc.",
    summary: "• Lead the development of complex frontend architectures for high-performance web applications\n• Collaborate closely with design, backend, and product teams to deliver exceptional user experiences\n• Implement best practices for performance optimization and scalable frontend solutions\n• Mentor junior developers and contribute to the technical direction of our frontend infrastructure\n• Work with cutting-edge technologies and stay current with industry trends\n• Participate in code reviews, technical discussions, and architectural decisions\n• Build and maintain applications that serve millions of users worldwide\n• Solve challenging technical problems and make significant impact on product success",
    responsibilities: ["Build responsive web applications", "Collaborate with designers", "Write clean code"],
    requiredSkills: ["React", "TypeScript", "CSS"],
    preferredSkills: ["Next.js", "Tailwind"],
    education: "Bachelor's in Computer Science",
    companyLogo: null,
    interviewDuration: "30",
  }
  
  const [activeTab, setActiveTab] = useState<TabType>("basics")
  const [formData, setFormData] = useState<JobPostingData>(mockJobData)
  const [currentResponsibility, setCurrentResponsibility] = useState("")
  const [currentRequiredSkill, setCurrentRequiredSkill] = useState("")
  const [currentPreferredSkill, setCurrentPreferredSkill] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([])
  const [dateTab, setDateTab] = useState<'start' | 'end'>('start')
  
  const timeSlotOptions = [
    "09:00 AM - 11:00 AM",
    "11:00 AM - 01:00 PM", 
    "02:00 PM - 04:00 PM",
    "04:00 PM - 06:00 PM"
  ]

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) newErrors.title = "Job title is required"
    if (!formData.department.trim()) newErrors.department = "Department is required"
    if (!formData.location) newErrors.location = "Location is required"
    if (!formData.employmentType) newErrors.employmentType = "Employment type is required"
    if (!formData.experienceLevel) newErrors.experienceLevel = "Experience level is required"
    if (!formData.summary.trim()) newErrors.summary = "Summary is required"
    if (formData.responsibilities.length === 0) newErrors.responsibilities = "At least one responsibility is required"
    if (formData.requiredSkills.length === 0) newErrors.requiredSkills = "At least one required skill is needed"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = () => {
    // Save to localStorage or API
    console.log("Saving draft:", formData)
    alert("Draft saved successfully!")
  }

  const handleUpdate = () => {
    if (validateForm()) {
      console.log("Updating job posting:", id, formData)
      alert("Job posting updated successfully!")
      router.push("/dashboard/job-postings")
    } else {
      // Scroll to first error
      const firstErrorKey = Object.keys(errors)[0]
      const element = document.getElementById(firstErrorKey)
      element?.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  const addResponsibility = () => {
    if (currentResponsibility.trim()) {
      setFormData({
        ...formData,
        responsibilities: [...formData.responsibilities, currentResponsibility.trim()],
      })
      setCurrentResponsibility("")
      if (errors.responsibilities) {
        setErrors({ ...errors, responsibilities: "" })
      }
    }
  }

  const removeResponsibility = (index: number) => {
    setFormData({
      ...formData,
      responsibilities: formData.responsibilities.filter((_, i) => i !== index),
    })
  }

  const addRequiredSkill = () => {
    if (currentRequiredSkill.trim()) {
      setFormData({
        ...formData,
        requiredSkills: [...formData.requiredSkills, currentRequiredSkill.trim()],
      })
      setCurrentRequiredSkill("")
      if (errors.requiredSkills) {
        setErrors({ ...errors, requiredSkills: "" })
      }
    }
  }

  const removeRequiredSkill = (index: number) => {
    setFormData({
      ...formData,
      requiredSkills: formData.requiredSkills.filter((_, i) => i !== index),
    })
  }

  const addPreferredSkill = () => {
    if (currentPreferredSkill.trim()) {
      setFormData({
        ...formData,
        preferredSkills: [...formData.preferredSkills, currentPreferredSkill.trim()],
      })
      setCurrentPreferredSkill("")
    }
  }

  const removePreferredSkill = (index: number) => {
    setFormData({
      ...formData,
      preferredSkills: formData.preferredSkills.filter((_, i) => i !== index),
    })
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
