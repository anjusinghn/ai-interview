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
          <h1 className="text-3xl font-light tracking-tight text-white">Edit Job Posting</h1>
          <p className="text-white/70 text-sm mt-1">Update job posting details</p>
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
              <Label className="text-white/90">Company Logo (Optional)</Label>
              <div className="flex items-center gap-4">
                {formData.companyLogo ? (
                  <div className="relative">
                    <img 
                      src={formData.companyLogo} 
                      alt="Company logo" 
                      className="w-20 h-20 rounded-lg object-cover border-2 border-white/20"
                    />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, companyLogo: null })}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                ) : (
                  <label className="w-20 h-20 rounded-lg border-2 border-dashed border-white/30 hover:border-white/50 flex items-center justify-center cursor-pointer transition-colors bg-white/5 hover:bg-white/10">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                    <Upload className="w-8 h-8 text-white/60" />
                  </label>
                )}
                <div className="text-xs text-white/60">
                  <p>Upload your company logo</p>
                  <p>Recommended: Square image, max 2MB</p>
                </div>
              </div>
            </div>

            <div className="space-y-2" id="title">
              <Label htmlFor="title" className="text-white/90">Job Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value })
                  if (errors.title) setErrors({ ...errors, title: "" })
                }}
                placeholder="e.g., Senior Frontend Developer"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              {errors.title && <p className="text-red-400 text-xs">{errors.title}</p>}
            </div>

            <div className="space-y-2" id="department">
              <Label htmlFor="department" className="text-white/90">Department *</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => {
                  setFormData({ ...formData, department: e.target.value })
                  if (errors.department) setErrors({ ...errors, department: "" })
                }}
                placeholder="e.g., Engineering"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              {errors.department && <p className="text-red-400 text-xs">{errors.department}</p>}
            </div>

            <div className="space-y-2" id="location">
              <Label htmlFor="location" className="text-white/90">Location *</Label>
              <Select value={formData.location} onValueChange={(v) => {
                setFormData({ ...formData, location: v })
                if (errors.location) setErrors({ ...errors, location: "" })
              }}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  <SelectItem value="onsite">Onsite</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
              {errors.location && <p className="text-red-400 text-xs">{errors.location}</p>}
            </div>

            <div className="space-y-2" id="employmentType">
              <Label htmlFor="employmentType" className="text-white/90">Employment Type *</Label>
              <Select value={formData.employmentType} onValueChange={(v) => {
                setFormData({ ...formData, employmentType: v })
                if (errors.employmentType) setErrors({ ...errors, employmentType: "" })
              }}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
              {errors.employmentType && <p className="text-red-400 text-xs">{errors.employmentType}</p>}
            </div>

            <div className="space-y-2" id="experienceLevel">
              <Label htmlFor="experienceLevel" className="text-white/90">Experience Level *</Label>
              <Select value={formData.experienceLevel} onValueChange={(v) => {
                setFormData({ ...formData, experienceLevel: v })
                if (errors.experienceLevel) setErrors({ ...errors, experienceLevel: "" })
              }}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  <SelectItem value="entry">Entry Level</SelectItem>
                  <SelectItem value="mid">Mid Level</SelectItem>
                  <SelectItem value="senior">Senior</SelectItem>
                  <SelectItem value="lead">Lead</SelectItem>
                  <SelectItem value="principal">Principal</SelectItem>
                </SelectContent>
              </Select>
              {errors.experienceLevel && <p className="text-red-400 text-xs">{errors.experienceLevel}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salaryMin" className="text-white/90">Min Salary (Optional)</Label>
                <Input
                  id="salaryMin"
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  placeholder="50000"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salaryMax" className="text-white/90">Max Salary (Optional)</Label>
                <Input
                  id="salaryMax"
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  placeholder="80000"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Description Tab */}
        {activeTab === "description" && (
          <motion.div
            key="description"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <h2 className="text-xl font-light text-white mb-4">Job Description</h2>

            <div className="space-y-2" id="summary">
              <Label htmlFor="summary" className="text-white/90">Summary *</Label>
              <Textarea
                id="summary"
                value={formData.summary}
                onChange={(e) => {
                  setFormData({ ...formData, summary: e.target.value })
                  if (errors.summary) setErrors({ ...errors, summary: "" })
                }}
                placeholder="Brief description of the role..."
                rows={4}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              {errors.summary && <p className="text-red-400 text-xs">{errors.summary}</p>}
            </div>

            <div className="space-y-2" id="responsibilities">
              <Label className="text-white/90">Responsibilities *</Label>
              <div className="flex gap-2">
                <Input
                  value={currentResponsibility}
                  onChange={(e) => setCurrentResponsibility(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addResponsibility())}
                  placeholder="Add a responsibility..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                <Button
                  type="button"
                  onClick={addResponsibility}
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  Add
                </Button>
              </div>
              {formData.responsibilities.length > 0 && (
                <ul className="space-y-2 mt-2">
                  {formData.responsibilities.map((resp, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
                    >
                      <span>{resp}</span>
                      <button
                        type="button"
                        onClick={() => removeResponsibility(index)}
                        className="text-red-400 hover:text-red-300 text-xs"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {errors.responsibilities && <p className="text-red-400 text-xs">{errors.responsibilities}</p>}
            </div>

            <div className="space-y-2" id="requiredSkills">
              <Label className="text-white/90">Required Skills *</Label>
              <div className="flex gap-2">
                <Input
                  value={currentRequiredSkill}
                  onChange={(e) => setCurrentRequiredSkill(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRequiredSkill())}
                  placeholder="Add a required skill..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                <Button
                  type="button"
                  onClick={addRequiredSkill}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                >
                  Add
                </Button>
              </div>
              {formData.requiredSkills.length > 0 && (
                <ul className="space-y-2 mt-2">
                  {formData.requiredSkills.map((skill, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => removeRequiredSkill(index)}
                        className="text-red-400 hover:text-red-300 text-xs"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {errors.requiredSkills && <p className="text-red-400 text-xs">{errors.requiredSkills}</p>}
            </div>

            <div className="space-y-2">
              <Label className="text-white/90">Preferred Skills (Optional)</Label>
              <div className="flex gap-2">
                <Input
                  value={currentPreferredSkill}
                  onChange={(e) => setCurrentPreferredSkill(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addPreferredSkill())}
                  placeholder="Add a preferred skill..."
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                <Button
                  type="button"
                  onClick={addPreferredSkill}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                >
                  Add
                </Button>
              </div>
              {formData.preferredSkills.length > 0 && (
                <ul className="space-y-2 mt-2">
                  {formData.preferredSkills.map((skill, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => removePreferredSkill(index)}
                        className="text-red-400 hover:text-red-300 text-xs"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="education" className="text-white/90">Education (Optional)</Label>
              <Input
                id="education"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                placeholder="e.g., Bachelor's in Computer Science"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
            </div>
          </motion.div>
        )}

        {/* Slots Tab */}
        {activeTab === "slots" && (
          <motion.div
            key="slots"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-6"
          >
            <h2 className="text-xl font-light text-white mb-4">Interview Slots</h2>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="interviewDuration" className="text-white/90">Interview Duration (minutes)</Label>
                <Input
                  id="interviewDuration"
                  type="number"
                  value={formData.interviewDuration}
                  onChange={(e) => setFormData({ ...formData, interviewDuration: e.target.value })}
                  placeholder="30"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>

              {/* Date Range Selection - with Start/End tabs */}
              <div className="space-y-3">
                <Label className="text-white/90">Select Date Range</Label>
                <div className="flex items-center gap-1 border-b border-white/10">
                  {(['start','end'] as const).map(tab => {
                    const isActive = dateTab === tab
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setDateTab(tab)}
                        className={`px-4 py-2 text-sm relative ${isActive ? 'text-white' : 'text-white/60 hover:text-white/80'}`}
                      >
                        {tab === 'start' ? 'Start' : 'End'}
                        {isActive && (
                          <motion.div layoutId="dateTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />
                        )}
                      </button>
                    )
                  })}
                </div>
                <div className="rounded-lg border border-white/20 bg-white/5 p-4">
                  {dateTab === 'start' ? (
                    <>
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        disabled={(date) => date < new Date()}
                        className="rounded-md bg-transparent"
                      />
                      {startDate && (
                        <p className="text-white/80 text-sm mt-2">Selected: {format(startDate, 'MMM dd, yyyy')}</p>
                      )}
                    </>
                  ) : (
                    <>
                      <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        disabled={(date) => !startDate || date < startDate}
                        className="rounded-md bg-transparent"
                      />
                      {endDate && (
                        <p className="text-white/80 text-sm mt-2">Selected: {format(endDate, 'MMM dd, yyyy')}</p>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Time Slots Selection */}
              <div className="space-y-4">
                <Label className="text-white/90">Available Time Slots (2 hour intervals)</Label>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlotOptions.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        if (selectedTimeSlots.includes(slot)) {
                          setSelectedTimeSlots(selectedTimeSlots.filter(s => s !== slot))
                        } else {
                          setSelectedTimeSlots([...selectedTimeSlots, slot])
                        }
                      }}
                      className={`
                        p-3 rounded-lg text-sm font-medium transition-all border
                        ${selectedTimeSlots.includes(slot)
                          ? 'bg-blue-600 text-white border-blue-500'
                          : 'bg-white/5 text-white/80 border-white/20 hover:bg-white/10'
                        }
                      `}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              {startDate && endDate && selectedTimeSlots.length > 0 && (
                <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    Slots Summary
                  </h4>
                  <p className="text-white/80 text-sm">
                    Available from <span className="font-medium">{format(startDate, "MMM dd")}</span> to{" "}
                    <span className="font-medium">{format(endDate, "MMM dd, yyyy")}</span>
                  </p>
                  <p className="text-white/80 text-sm mt-1">
                    Time slots: {selectedTimeSlots.length} selected
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTimeSlots.map((slot) => (
                      <span
                        key={slot}
                        className="px-2 py-1 rounded bg-green-500/20 text-green-300 text-xs border border-green-500/30"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl">
        <div className="flex gap-3">
            <Button
              onClick={handleSaveDraft}
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button
              onClick={handleUpdate}
              disabled={!isFormValid}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Update Job Posting
            </Button>
          </div>
      </div>
    </div>
  )
}
