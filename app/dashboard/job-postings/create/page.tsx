"use client"

import { useState, useEffect } from "react"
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
import { useRouter } from "next/navigation"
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

export default function CreateJobPostingPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>("basics")
  const [formData, setFormData] = useState<JobPostingData>({
    title: "",
    department: "",
    location: "",
    employmentType: "",
    experienceLevel: "",
    salaryMin: "",
    salaryMax: "",
    summary: "",
    responsibilities: [],
    requiredSkills: [],
    preferredSkills: [],
    education: "",
    companyLogo: null,
    interviewDuration: "30",
  })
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

  const handlePublish = () => {
    if (validateForm()) {
      // Publish to API
      console.log("Publishing:", formData)
      alert("Job posting published!")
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
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, companyLogo: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const isFormValid =
    formData.title &&
    formData.department &&
    formData.location &&
    formData.employmentType &&
    formData.experienceLevel &&
    formData.summary &&
    formData.responsibilities.length > 0 &&
    formData.requiredSkills.length > 0

  const tabs = [
    { id: "basics" as TabType, label: "Basics" },
    { id: "description" as TabType, label: "Description" },
    { id: "slots" as TabType, label: "Slots" },
  ]

  const basicsCompleted = Boolean(
    formData.title &&
    formData.department
  )
  const descriptionCompleted = Boolean(
    formData.summary && formData.responsibilities.length > 0
  )
  const slotsCompleted = Boolean(startDate && endDate && selectedTimeSlots.length > 0)
  const completedCount = [basicsCompleted, descriptionCompleted, slotsCompleted].filter(Boolean).length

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
          <h1 className="text-3xl font-light tracking-tight text-white">Create Job Posting</h1>
          <p className="text-white/70 text-sm mt-1">Fill in the details below</p>
        </div>
      </div>

      {/* Horizontal Tabs */}
      <div className="border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              const isCompleted = 
                (tab.id === "basics" && formData.title && formData.department) ||
                (tab.id === "description" && formData.summary && formData.responsibilities.length > 0) ||
                (tab.id === "slots" && startDate && endDate && selectedTimeSlots.length > 0)
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    px-6 py-3 text-sm font-medium transition-all relative
                    ${isActive
                      ? 'text-white bg-white/5'
                      : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                    }
                  `}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    />
                  )}
                  {isCompleted && !isActive && (
                    <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-green-400" />
                  )}
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                style={{ width: `${(completedCount / tabs.length) * 100}%` }}
              />
            </div>
            <div className="text-xs text-white/60">
              {completedCount} / {tabs.length} completed
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "basics" && (
          <motion.div
            key="basics"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <h2 className="text-xl font-light text-white mb-4">Basics</h2>

            {/* Company Logo Upload */}
            <div className="space-y-2">
