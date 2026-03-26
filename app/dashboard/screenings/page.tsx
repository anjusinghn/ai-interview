"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Users, Search, FileText, Linkedin, Globe, ArrowLeft, CheckCircle2, Edit, Info, Trash2, X, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AgendaComponent } from "@/components/AgendaComponent"
import { demoCandidates } from "@/lib/demoCandidates"
import { CSVUploader } from "@/components/CSVUploader"
import { CandidateFunnel, getDefaultFunnelStages } from "../components/CandidateFunnel"

interface Candidate {
  Name: string
  Phno: string
  Mail: string
  Resume: string
  Portfolio: string
  Linkedin: string
  status: "pending" | "invitation-sent" | "scheduled" | "screened"
}

interface Screening {
  id: string
  name: string
  jobPostingId: string
  jobTitle: string
  candidates: Candidate[]
  agenda: string[]
  duration: number
  createdAt: string
}

type ViewTab = "list" | "create" | "details" | "edit"

const statusConfig = {
  pending: { label: "Pending" },
  "invitation-sent": { label: "Invitation Sent" },
  scheduled: { label: "Scheduled" },
  screened: { label: "Screened" },
}

interface CandidateManagerProps {
  candidates: any[]
  setCandidates: (value: any[]) => void
  handleCSVUpload: (data: any[], headers: string[]) => void
  errors: Record<string, string>
  openCandidateEdit: (candidate: any, index: number) => void
}

function CandidateManager({
  candidates,
  setCandidates,
  handleCSVUpload,
  errors,
  openCandidateEdit,
}: CandidateManagerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  const filteredCandidates = candidates.filter(candidate =>
    candidate.Name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.Mail?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedCandidates = filteredCandidates.slice(startIndex, endIndex)

  const removeCandidate = (index: number) => {
    const actualIndex = startIndex + index
    const newCandidates = [...candidates]
    newCandidates.splice(actualIndex, 1)
    setCandidates(newCandidates)
  }

  return (
    <div className="space-y-4">
      {/* Upload Section */}
      <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4">
        <div className="space-y-2">
          <Label className="text-white/90">Upload Candidates CSV *</Label>
          <CSVUploader
            onFileUpload={handleCSVUpload}
            expectedHeaders={["Name", "Phno", "Mail", "Resume", "Portfolio", "Linkedin"]}
          />
          {errors.csv && <p className="text-red-400 text-xs">{errors.csv}</p>}
          {candidates.length > 0 && (
            <p className="text-green-400 text-sm">✓ {candidates.length} candidates loaded</p>
          )}
        </div>
      </div>

      {/* Candidates Table */}
      {candidates.length > 0 && (
        <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Filters */}
          <div className="p-4 border-b border-white/10 flex items-center gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                <Input
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Search by name or email..."
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-white/60">Per page:</span>
              <Select value={itemsPerPage.toString()} onValueChange={(value) => {
                setItemsPerPage(parseInt(value))
                setCurrentPage(1)
              }}>
                <SelectTrigger className="w-[80px] h-9 bg-white/10 border-white/20 text-white text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-white/5">
                  <TableHead className="text-white/90 font-medium">Name</TableHead>
                  <TableHead className="text-white/90 font-medium">Email</TableHead>
                  <TableHead className="text-white/90 font-medium">Phone</TableHead>
                  <TableHead className="text-white/90 font-medium">Resume</TableHead>
                  <TableHead className="text-white/90 font-medium">Portfolio</TableHead>
                  <TableHead className="text-white/90 font-medium">LinkedIn</TableHead>
                  <TableHead className="text-white/90 font-medium w-20">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCandidates.map((candidate, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.02 }}
                    className="border-white/10 hover:bg-white/5 transition-colors"
                  >
                    <TableCell 
                      className="text-white font-medium cursor-pointer hover:text-blue-300 transition-colors"
                      onClick={() => openCandidateEdit(candidate, startIndex + index)}
                    >
                      {candidate.Name}
                    </TableCell>
                    <TableCell className="text-white/80 text-sm">{candidate.Mail}</TableCell>
                    <TableCell className="text-white/80 text-sm">{candidate.Phno}</TableCell>
                    <TableCell>
                      {candidate.Resume && (
                        <a
                          href={candidate.Resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs"
                        >
                          <FileText className="w-3 h-3" />
                          View
                        </a>
                      )}
                    </TableCell>
                    <TableCell>
                      {candidate.Portfolio && (
                        <a
                          href={candidate.Portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs"
                        >
                          <Globe className="w-3 h-3" />
                          Visit
                        </a>
                      )}
                    </TableCell>
                    <TableCell>
                      {candidate.Linkedin && (
                        <a
                          href={candidate.Linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-xs"
                        >
                          <Linkedin className="w-3 h-3" />
                          Profile
                        </a>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openCandidateEdit(candidate, startIndex + index)}
                          className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-blue-300 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeCandidate(index)}
                          className="p-1.5 rounded hover:bg-white/10 text-white/60 hover:text-red-300 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="p-4 border-t border-white/10 flex items-center justify-between">
              <div className="text-sm text-white/60">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredCandidates.length)} of {filteredCandidates.length} candidates
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                >
                  Previous
                </Button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNum
                    if (totalPages <= 5) {
                      pageNum = i + 1
                    } else if (currentPage <= 3) {
                      pageNum = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i
                    } else {
                      pageNum = currentPage - 2 + i
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-1 rounded text-sm transition-colors ${
                          currentPage === pageNum
                            ? "bg-blue-600 text-white"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

interface CreateScreeningFormProps {
  screeningName: string
  setScreeningName: (value: string) => void
  selectedJob: string
  setSelectedJob: (value: string) => void
  agenda: string[]
  setAgenda: (value: string[]) => void
  duration: string
  setDuration: (value: string) => void
  aiInstructions: string
  setAiInstructions: (value: string) => void
  candidates: any[]
  setCandidates: (value: any[]) => void
  errors: Record<string, string>
  setErrors: (value: Record<string, string>) => void
  createFormTab: "general" | "agenda" | "candidates"
  setCreateFormTab: (value: "general" | "agenda" | "candidates") => void
  showInfo: boolean
  setShowInfo: (value: boolean) => void
  mockJobPostings: { id: string; title: string }[]
  handleCSVUpload: (data: any[], headers: string[]) => void
  handleCreateScreening: () => void
  setCurrentTab: (value: ViewTab) => void
  openCandidateEdit: (candidate: any, index: number) => void
}

export function CreateScreeningForm({
  screeningName,
  setScreeningName,
  selectedJob,
  setSelectedJob,
  agenda,
  setAgenda,
  duration,
  setDuration,
  aiInstructions,
  setAiInstructions,
  candidates,
  setCandidates,
  errors,
  setErrors,
  createFormTab,
  setCreateFormTab,
  showInfo,
  setShowInfo,
  mockJobPostings,
  handleCSVUpload,
  handleCreateScreening,
  setCurrentTab,
  openCandidateEdit,
}: CreateScreeningFormProps) {
  const tabs = [
    { id: "general" as const, label: "General" },
    { id: "agenda" as const, label: "Agenda" },
    { id: "candidates" as const, label: "Candidates" },
  ]

  const generalCompleted = Boolean(screeningName && selectedJob && duration)
  const agendaCompleted = Boolean(agenda.length > 0)
  const candidatesCompleted = Boolean(candidates.length > 0)
  const completedCount = [generalCompleted, agendaCompleted, candidatesCompleted].filter(Boolean).length

  return (
    <motion.div
      key="create"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentTab("list")}
          className="text-white/80 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white">Create Screening</h1>
          <p className="text-white/70 text-sm mt-1">Set up a new candidate screening</p>
        </div>
      </div>

      {/* Horizontal Tabs with Progress */}
      <div className="border-b border-white/10 relative rounded-t-xl overflow-hidden">
        {/* Fade effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#00172B] via-transparent to-[#00172B]/20 pointer-events-none z-10 rounded-t-xl" />
        <div className="flex items-center justify-between relative z-20">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide px-2">
            {tabs.map((tab) => {
              const isActive = createFormTab === tab.id
              const isCompleted = 
                (tab.id === "general" && generalCompleted) ||
                (tab.id === "agenda" && agendaCompleted) ||
                (tab.id === "candidates" && candidatesCompleted)
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setCreateFormTab(tab.id)}
                  className={`
                    px-6 py-3 text-sm font-medium transition-all relative whitespace-nowrap rounded-t-lg
                    ${isActive
                      ? 'text-white bg-white/5'
                      : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                    }
                  `}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeCreateTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    />
                  )}
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-3 px-4 py-2 shrink-0">
            <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                style={{ width: `${(completedCount / tabs.length) * 100}%` }}
              />
            </div>
            <span className="text-xs text-white/60">{completedCount}/{tabs.length}</span>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {createFormTab === "general" && (
          <motion.div
            key="general"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="screeningName" className="text-white/90">Screening Name *</Label>
              <Input
                id="screeningName"
                value={screeningName}
                onChange={(e) => {
                  setScreeningName(e.target.value)
                  if (errors.screeningName) setErrors({ ...errors, screeningName: "" })
                }}
                placeholder="e.g., Q1 Frontend Screening"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              {errors.screeningName && <p className="text-red-400 text-xs">{errors.screeningName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobPosting" className="text-white/90">Select Job Posting *</Label>
              <Select value={selectedJob} onValueChange={(v) => {
                setSelectedJob(v)
                if (errors.selectedJob) setErrors({ ...errors, selectedJob: "" })
              }}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Choose a job posting" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  {mockJobPostings.map(job => (
                    <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.selectedJob && <p className="text-red-400 text-xs">{errors.selectedJob}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white/90">Screening Duration *</Label>
                <button
                  type="button"
                  onClick={() => setShowInfo(!showInfo)}
                  className="w-4 h-4 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                  title="Duration information"
                >
                  <Info className="w-3 h-3 text-white/70" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: "5", label: "5 mins" },
                  { value: "10", label: "10 mins" },
                  { value: "15", label: "15 mins" },
                  { value: "20", label: "20 mins" }
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setDuration(option.value)
                      if (errors.duration) setErrors({ ...errors, duration: "" })
                    }}
                    className={`
                      p-4 rounded-lg border-2 transition-all text-center
                      ${duration === option.value
                        ? "bg-blue-600 border-blue-500 text-white shadow-lg"
                        : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:border-white/30"
                      }
                    `}
                  >
                    <div className="font-semibold">{option.label}</div>
                  </button>
                ))}
              </div>
              {errors.duration && <p className="text-red-400 text-xs">{errors.duration}</p>}
              {showInfo && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mt-2">
                  <p className="text-blue-200 text-sm">
                    The AI will try to end the meeting before it hits this duration limit. Sessions are typically 2-3 minutes shorter than the selected time.
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCurrentTab("list")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setCreateFormTab("agenda")}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Next: Agenda
              </Button>
            </div>
          </motion.div>
        )}

        {createFormTab === "agenda" && (
          <motion.div
            key="agenda"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <AgendaComponent
              agenda={agenda}
              onChange={setAgenda}
              placeholder="Add a talking point or question for this meeting."
              label="Agenda *"
            />
            {errors.agenda && <p className="text-red-400 text-xs">{errors.agenda}</p>}

            <div className="space-y-2">
              <Label htmlFor="aiInstructions" className="text-white/90">Additional AI Instructions</Label>
              <Textarea
                id="aiInstructions"
                value={aiInstructions}
                onChange={(e) => setAiInstructions(e.target.value)}
                placeholder="e.g., Focus on technical skills, be friendly and conversational..."
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[120px]"
              />
              <p className="text-white/60 text-xs">
                Optional: Provide specific instructions for how the AI should conduct the screening
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCreateFormTab("general")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Back
              </Button>
              <Button
                onClick={() => setCreateFormTab("candidates")}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Next: Candidates
              </Button>
            </div>
          </motion.div>
        )}

        {createFormTab === "candidates" && (
          <motion.div
            key="candidates"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <CandidateManager
              candidates={candidates}
              setCandidates={setCandidates}
              handleCSVUpload={handleCSVUpload}
              errors={errors}
              openCandidateEdit={openCandidateEdit}
            />

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCreateFormTab("agenda")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Back
              </Button>
              <Button
                onClick={handleCreateScreening}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Create Screening
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface EditScreeningFormProps {
  screeningName: string
  setScreeningName: (value: string) => void
  selectedJob: string
  setSelectedJob: (value: string) => void
  agenda: string[]
  setAgenda: (value: string[]) => void
  duration: string
  setDuration: (value: string) => void
  aiInstructions: string
  setAiInstructions: (value: string) => void
  candidates: any[]
  setCandidates: (value: any[]) => void
  errors: Record<string, string>
  setErrors: (value: Record<string, string>) => void
  createFormTab: "general" | "agenda" | "candidates"
  setCreateFormTab: (value: "general" | "agenda" | "candidates") => void
  showInfo: boolean
  setShowInfo: (value: boolean) => void
  mockJobPostings: { id: string; title: string }[]
  handleCSVUpload: (data: any[], headers: string[]) => void
  handleCreateScreening: () => void
  setCurrentTab: (value: ViewTab) => void
  selectedScreening: Screening
  allCandidates: any[]
  openCandidateEdit: (candidate: any, index: number) => void
}

export function EditScreeningForm({
  screeningName,
  setScreeningName,
  selectedJob,
  setSelectedJob,
  agenda,
  setAgenda,
  duration,
  setDuration,
  aiInstructions,
  setAiInstructions,
  candidates,
  setCandidates,
  errors,
  setErrors,
  createFormTab,
  setCreateFormTab,
  showInfo,
  setShowInfo,
  mockJobPostings,
  handleCSVUpload,
  handleCreateScreening,
  setCurrentTab,
  selectedScreening,
  allCandidates,
  openCandidateEdit,
}: EditScreeningFormProps) {
  const tabs = [
    { id: "general" as const, label: "General" },
    { id: "agenda" as const, label: "Agenda" },
    { id: "candidates" as const, label: "Candidates" },
  ]

  const generalCompleted = Boolean(screeningName && selectedJob && duration)
  const agendaCompleted = Boolean(agenda.length > 0)
  const candidatesCompleted = Boolean(candidates.length > 0)
  const completedCount = [generalCompleted, agendaCompleted, candidatesCompleted].filter(Boolean).length

  // Pagination state for edit candidates
  const [editCurrentPage, setEditCurrentPage] = useState(1)
  const editItemsPerPage = 5 // Fixed at 5 per page as requested
  
  const totalEditPages = Math.ceil(allCandidates.length / editItemsPerPage)
  const editStartIndex = (editCurrentPage - 1) * editItemsPerPage
  const editEndIndex = editStartIndex + editItemsPerPage
  const paginatedEditCandidates = allCandidates.slice(editStartIndex, editEndIndex)

  return (
    <motion.div
      key="edit"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCurrentTab("details")}
          className="text-white/80 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-light tracking-tight text-white">Edit Screening</h1>
          <p className="text-white/70 text-sm mt-1">Update screening details</p>
        </div>
      </div>

      {/* Horizontal Tabs with Progress */}
      <div className="border-b border-white/10 relative rounded-t-xl overflow-hidden">
        {/* Fade effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#00172B] via-transparent to-[#00172B]/20 pointer-events-none z-10 rounded-t-xl" />
        <div className="flex items-center justify-between relative z-20">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide px-2">
            {tabs.map((tab) => {
              const isActive = createFormTab === tab.id
              const isCompleted = 
                (tab.id === "general" && generalCompleted) ||
                (tab.id === "agenda" && agendaCompleted) ||
                (tab.id === "candidates" && candidatesCompleted)
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setCreateFormTab(tab.id)}
                  className={`
                    px-6 py-3 text-sm font-medium transition-all relative whitespace-nowrap rounded-t-lg
                    ${isActive
                      ? 'text-white bg-white/5'
                      : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                    }
                  `}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeEditTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                    />
                  )}
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-3 px-4 py-2 shrink-0">
            <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                style={{ width: `${(completedCount / tabs.length) * 100}%` }}
              />
            </div>
            <span className="text-xs text-white/60">{completedCount}/{tabs.length}</span>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {createFormTab === "general" && (
          <motion.div
            key="general"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="screeningName" className="text-white/90">Screening Name *</Label>
              <Input
                id="screeningName"
                value={screeningName}
                onChange={(e) => {
                  setScreeningName(e.target.value)
                  if (errors.screeningName) setErrors({ ...errors, screeningName: "" })
                }}
                placeholder="e.g., Q1 Frontend Screening"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              {errors.screeningName && <p className="text-red-400 text-xs">{errors.screeningName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobPosting" className="text-white/90">Select Job Posting *</Label>
              <Select value={selectedJob} onValueChange={(v) => {
                setSelectedJob(v)
                if (errors.selectedJob) setErrors({ ...errors, selectedJob: "" })
              }}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Choose a job posting" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  {mockJobPostings.map(job => (
                    <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.selectedJob && <p className="text-red-400 text-xs">{errors.selectedJob}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Label className="text-white/90">Screening Duration *</Label>
                <button
                  type="button"
                  onClick={() => setShowInfo(!showInfo)}
                  className="w-4 h-4 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                  title="Duration information"
                >
                  <Info className="w-3 h-3 text-white/70" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: "5", label: "5 mins" },
                  { value: "10", label: "10 mins" },
                  { value: "15", label: "15 mins" },
                  { value: "20", label: "20 mins" }
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setDuration(option.value)
                      if (errors.duration) setErrors({ ...errors, duration: "" })
                    }}
                    className={`
                      p-4 rounded-lg border-2 transition-all text-center
                      ${duration === option.value
                        ? "bg-blue-500/30 border-blue-500/50 text-white shadow-md"
                        : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:border-white/30"
                      }
                    `}
                  >
                    <div className="font-semibold">{option.label}</div>
                  </button>
                ))}
              </div>
              {errors.duration && <p className="text-red-400 text-xs">{errors.duration}</p>}
              {showInfo && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mt-2">
                  <p className="text-blue-200 text-sm">
                    The AI will try to end the meeting before it hits this duration limit. Sessions are typically 2-3 minutes shorter than the selected time.
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCurrentTab("details")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setCreateFormTab("agenda")}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Next: Agenda
              </Button>
            </div>
          </motion.div>
        )}

        {createFormTab === "agenda" && (
          <motion.div
            key="agenda"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4"
          >
            <AgendaComponent
              agenda={agenda}
              onChange={setAgenda}
              placeholder="Add a talking point or question for this meeting."
              label="Agenda *"
            />
            {errors.agenda && <p className="text-red-400 text-xs">{errors.agenda}</p>}

            <div className="space-y-2">
              <Label htmlFor="aiInstructions" className="text-white/90">Additional AI Instructions</Label>
              <Textarea
                id="aiInstructions"
                value={aiInstructions}
                onChange={(e) => setAiInstructions(e.target.value)}
                placeholder="e.g., Focus on technical skills, be friendly and conversational..."
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[120px]"
              />
              <p className="text-white/60 text-xs">
                Optional: Provide specific instructions for how the AI should conduct the screening
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCreateFormTab("general")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Back
              </Button>
              <Button
                onClick={() => setCreateFormTab("candidates")}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Next: Candidates
              </Button>
            </div>
          </motion.div>
        )}

        {createFormTab === "candidates" && (
          <motion.div
            key="candidates"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Candidates Table for Editing */}
            <div className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-white">Edit Candidate List</h3>
                    <p className="text-white/60 text-sm">Select which candidates to include in this screening</p>
                  </div>
                  {totalEditPages > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={editCurrentPage === 1}
                        className="p-2 rounded border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed bg-transparent"
                        title="Previous page"
                      >
                        ‹
                      </button>
                      <span className="text-sm text-white/60">
                        {editCurrentPage} of {totalEditPages}
                      </span>
                      <button
                        onClick={() => setEditCurrentPage(prev => Math.min(prev + 1, totalEditPages))}
                        disabled={editCurrentPage === totalEditPages}
                        className="p-2 rounded border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed bg-transparent"
                        title="Next page"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    {/* Filter Row */}
                    <TableRow className="border-white/10 bg-[#00172B]/60">
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                      <TableHead className="text-white/70 font-normal text-xs">
                        <Select defaultValue="all">
                          <SelectTrigger className="h-8 w-full bg-transparent border-white/10 text-white/70 text-xs hover:bg-white/5">
                            <SelectValue placeholder="Filter" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                            <SelectItem value="all">Show All</SelectItem>
                            <SelectItem value="5">Show 5</SelectItem>
                            <SelectItem value="10">Show 10</SelectItem>
                            <SelectItem value="15">Show 15</SelectItem>
                            <SelectItem value="20">Show 20</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableHead>
                    </TableRow>
                    {/* Header Row */}
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-white/90 font-medium w-12">
                        <input
                          type="checkbox"
                          checked={candidates.length === allCandidates.length}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setCandidates(allCandidates.map(c => ({ ...c, status: "pending" })))
                            } else {
                              setCandidates([])
                            }
                          }}
                          className="rounded border-white/20 bg-[#00172B]/50"
                        />
                      </TableHead>
                      <TableHead className="text-white/90 font-medium">Name</TableHead>
                      <TableHead className="text-white/90 font-medium">Email</TableHead>
                      <TableHead className="text-white/90 font-medium">Phone</TableHead>
                      <TableHead className="text-white/90 font-medium">Resume</TableHead>
                      <TableHead className="text-white/90 font-medium">Portfolio</TableHead>
                      <TableHead className="text-white/90 font-medium">LinkedIn</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedEditCandidates.map((candidate, index) => {
                      const isSelected = candidates.some(c => c.Name === candidate.Name)
                      return (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.02 }}
                          className="border-white/10 hover:bg-white/5 transition-colors"
                        >
                          <TableCell>
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setCandidates([...candidates, { ...candidate, status: "pending" }])
                                } else {
                                  setCandidates(candidates.filter(c => c.Name !== candidate.Name))
                                }
                              }}
                              className="rounded border-white/20 bg-[#00172B]/50"
                            />
                          </TableCell>
                          <TableCell 
                            className="text-white font-medium cursor-pointer hover:text-blue-300 transition-colors"
                            onClick={() => openCandidateEdit(candidate, candidates.findIndex(c => c.Name === candidate.Name))}
                          >
                            {candidate.Name}
                          </TableCell>
                          <TableCell className="text-white/80">{candidate.Mail}</TableCell>
                          <TableCell className="text-white/80">{candidate.Phno}</TableCell>
                          <TableCell>
                            {candidate.Resume && (
                              <a
                                href={candidate.Resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                              >
                                <FileText className="w-4 h-4" />
                                <span>View</span>
                              </a>
                            )}
                          </TableCell>
                          <TableCell>
                            {candidate.Portfolio && (
                              <a
                                href={candidate.Portfolio}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                              >
                                <Globe className="w-4 h-4" />
                                <span>Visit</span>
                              </a>
                            )}
                          </TableCell>
                          <TableCell>
                            {candidate.Linkedin && (
                              <a
                                href={candidate.Linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                              >
                                <Linkedin className="w-4 h-4" />
                                <span>Profile</span>
                              </a>
                            )}
                          </TableCell>
                        </motion.tr>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setCreateFormTab("agenda")}
                variant="ghost"
                className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                Back
              </Button>
              <Button
                onClick={handleCreateScreening}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                Update Screening
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ScreeningsPage() {
  const [currentTab, setCurrentTab] = useState<ViewTab>("list")
  const [selectedScreening, setSelectedScreening] = useState<Screening | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterJob, setFilterJob] = useState<string>("all")
  const [sendingInvitations, setSendingInvitations] = useState(false)
  
  // Reset page when screening or search changes
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedScreening, searchQuery])
  
  // Create form state
  const [screeningName, setScreeningName] = useState("")
  const [selectedJob, setSelectedJob] = useState("")
  const [agenda, setAgenda] = useState<string[]>([])
  const [duration, setDuration] = useState("15")
  const [aiInstructions, setAiInstructions] = useState("")
  const [candidates, setCandidates] = useState<any[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [createFormTab, setCreateFormTab] = useState<"general" | "agenda" | "candidates">("general")

  // Edit form state
  const [editScreeningName, setEditScreeningName] = useState("")
  const [editSelectedJob, setEditSelectedJob] = useState("")
  const [editAgenda, setEditAgenda] = useState<string[]>([])
  const [editDuration, setEditDuration] = useState("15")
  const [editAiInstructions, setEditAiInstructions] = useState("")
  const [editCandidates, setEditCandidates] = useState<any[]>([])
  const [editFormTab, setEditFormTab] = useState<"general" | "agenda" | "candidates">("general")

  // Info tooltip state
  const [showInfo, setShowInfo] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(6)

  // Candidate editing modal state
  const [editingCandidate, setEditingCandidate] = useState<any>(null)
  const [editingCandidateIndex, setEditingCandidateIndex] = useState<number>(-1)

  // Populate edit form when entering edit mode
  const handleEditScreening = () => {
    if (selectedScreening) {
      setEditScreeningName(selectedScreening.name)
      setEditSelectedJob(selectedScreening.jobPostingId)
      setEditAgenda(selectedScreening.agenda)
      setEditDuration(selectedScreening.duration.toString())
      setEditAiInstructions("") // This would come from screening data in a real app
      setEditCandidates(selectedScreening.candidates)
    }
    setCurrentTab("edit")
    setEditFormTab("general")
  }

  // Mock data
  const mockJobPostings = [
    { id: "demo-1", title: "Senior Frontend Developer (Demo)" },
  ]

  const mockScreening: Screening = {
    id: "1",
    name: "Q1 Frontend Screening",
    jobPostingId: "demo-1",
    jobTitle: "Senior Frontend Developer (Demo)",
    candidates: demoCandidates.slice(0, 50).map(candidate => ({
      ...candidate,
      status: "pending" as const
    })),
    agenda: [
      "Introduction and overview of the role",
      "Technical assessment - React and TypeScript skills",
      "Problem-solving and coding challenges",
      "Questions about past projects and experience",
      "Cultural fit and team dynamics discussion"
    ],
    duration: 15,
    createdAt: new Date().toISOString()
  }

  const handleCSVUpload = (data: any[], headers: string[]) => {
    const candidatesWithStatus = data.map(c => ({ ...c, status: "pending" as const }))
    setCandidates(candidatesWithStatus)
    if (errors.csv) {
      setErrors({ ...errors, csv: "" })
    }
  }

  const handleCreateScreening = () => {
    const newErrors: Record<string, string> = {}
    if (!screeningName.trim()) newErrors.screeningName = "Screening name is required"
    if (!selectedJob) newErrors.selectedJob = "Please select a job posting"
    if (agenda.length === 0) newErrors.agenda = "Please add at least one agenda item"
    if (!duration) newErrors.duration = "Duration is required"
    if (candidates.length === 0) newErrors.csv = "Please upload candidates CSV"

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      console.log("Creating screening:", { screeningName, selectedJob, agenda, duration, candidates })
      // Reset form and go back to list
      setScreeningName("")
      setSelectedJob("")
      setAgenda([])
      setDuration("15")
      setCandidates([])
      setCurrentTab("list")
    }
  }

  const handleUpdateScreening = () => {
    const newErrors: Record<string, string> = {}
    if (!editScreeningName.trim()) newErrors.editScreeningName = "Screening name is required"
    if (!editSelectedJob) newErrors.editSelectedJob = "Please select a job posting"
    if (editAgenda.length === 0) newErrors.editAgenda = "Please add at least one agenda item"
    if (!editDuration) newErrors.editDuration = "Duration is required"

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      console.log("Updating screening:", { editScreeningName, editSelectedJob, editAgenda, editDuration })
      // Update the screening data
      if (selectedScreening) {
        const updatedScreening = {
          ...selectedScreening,
          name: editScreeningName,
          jobPostingId: editSelectedJob,
          agenda: editAgenda,
          duration: parseInt(editDuration)
        }
        setSelectedScreening(updatedScreening)
      }
      setCurrentTab("details")
    }
  }

  const filteredCandidates = selectedScreening?.candidates.filter(candidate =>
    candidate.Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.Mail.toLowerCase().includes(searchQuery.toLowerCase())
  ) || []

  // Pagination logic
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedCandidates = filteredCandidates.slice(startIndex, endIndex)

  const updateCandidateStatus = (candidateIndex: number, newStatus: Candidate["status"]) => {
    if (selectedScreening) {
      const updatedCandidates = [...selectedScreening.candidates]
      updatedCandidates[candidateIndex] = { ...updatedCandidates[candidateIndex], status: newStatus }
      setSelectedScreening({ ...selectedScreening, candidates: updatedCandidates })
    }
  }

  const openCandidateEdit = (candidate: any, index: number) => {
    setEditingCandidate({ ...candidate })
    setEditingCandidateIndex(index)
  }

  const saveCandidateEdit = () => {
    if (editingCandidate && editingCandidateIndex >= 0 && selectedScreening) {
      const updatedCandidates = [...selectedScreening.candidates]
      updatedCandidates[editingCandidateIndex] = { ...editingCandidate }
      setSelectedScreening({ ...selectedScreening, candidates: updatedCandidates })
      setEditingCandidate(null)
      setEditingCandidateIndex(-1)
    }
  }

  const cancelCandidateEdit = () => {
    setEditingCandidate(null)
    setEditingCandidateIndex(-1)
  }

  const handleSendInvitations = async () => {
    if (!selectedScreening) return
    
    const pendingCandidates = selectedScreening.candidates.filter(c => c.status === "pending")
    
    if (pendingCandidates.length === 0) {
      alert("No pending candidates to invite")
      return
    }

    setSendingInvitations(true)
    
    try {
      const response = await fetch('/api/invitations/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidates: pendingCandidates,
          jobPostingId: selectedScreening.jobPostingId,
          screeningId: selectedScreening.id,
          companyName: "Demo Inc."
        })
      })

      const data = await response.json()

      if (data.success) {
        const updatedCandidates = selectedScreening.candidates.map(c => 
          c.status === "pending" ? { ...c, status: "invitation-sent" as const } : c
        )
        setSelectedScreening({ ...selectedScreening, candidates: updatedCandidates })
        alert(`Successfully sent ${pendingCandidates.length} invitations!`)
      } else {
        alert("Failed to send invitations: " + data.error)
      }
    } catch (error) {
      console.error("Error sending invitations:", error)
      alert("Failed to send invitations")
    } finally {
      setSendingInvitations(false)
    }
  }

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {/* LIST TAB */}
        {currentTab === "list" && (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-light tracking-tight text-white">Screenings</h1>
                <p className="text-white/70 text-sm mt-1">Manage candidate screenings and interviews</p>
              </div>
              <Button
                onClick={() => setCurrentTab("create")}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Screening
              </Button>
            </div>

            {/* Screening Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => {
                setSelectedScreening(mockScreening)
                setCurrentTab("details")
              }}
              className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 hover:bg-white/5 transition-all hover:-translate-y-0.5 hover:shadow-xl cursor-pointer relative"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-white mb-1">{mockScreening.name}</h3>
                  <p className="text-white/60 text-sm mb-3">{mockScreening.jobTitle}</p>
                </div>
                <div className="text-red-400/60 text-xs font-medium">
                  {mockScreening.candidates.length} candidates
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* CREATE TAB */}
        {currentTab === "create" && (
          <CreateScreeningForm
            screeningName={screeningName}
            setScreeningName={setScreeningName}
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
            agenda={agenda}
            setAgenda={setAgenda}
            duration={duration}
            setDuration={setDuration}
            aiInstructions={aiInstructions}
            setAiInstructions={setAiInstructions}
            candidates={candidates}
            setCandidates={setCandidates}
            errors={errors}
            setErrors={setErrors}
            createFormTab={createFormTab}
            setCreateFormTab={setCreateFormTab}
            showInfo={showInfo}
            setShowInfo={setShowInfo}
            mockJobPostings={mockJobPostings}
            handleCSVUpload={handleCSVUpload}
            handleCreateScreening={handleCreateScreening}
            setCurrentTab={setCurrentTab}
            openCandidateEdit={openCandidateEdit}
          />
        )}

        {/* CREATE TAB OLD */}
        {false && (
          <motion.div
            key="create"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Header with Back Button */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentTab("list")}
                className="text-white/80 hover:text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-light tracking-tight text-white">Create Screening</h1>
                <p className="text-white/70 text-sm mt-1">Set up a new candidate screening</p>
              </div>
            </div>

            {/* Create Form */}
            <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl space-y-4">
              <div className="space-y-2">
                <Label htmlFor="screeningName" className="text-white/90">Screening Name *</Label>
                <Input
                  id="screeningName"
                  value={screeningName}
                  onChange={(e) => {
                    setScreeningName(e.target.value)
                    if (errors.screeningName) setErrors({ ...errors, screeningName: "" })
                  }}
                  placeholder="e.g., Q1 Frontend Screening"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                />
                {errors.screeningName && <p className="text-red-400 text-xs">{errors.screeningName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobPosting" className="text-white/90">Select Job Posting *</Label>
                <Select value={selectedJob} onValueChange={(v) => {
                  setSelectedJob(v)
                  if (errors.selectedJob) setErrors({ ...errors, selectedJob: "" })
                }}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Choose a job posting" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                    {mockJobPostings.map(job => (
                      <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.selectedJob && <p className="text-red-400 text-xs">{errors.selectedJob}</p>}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label className="text-white/90">Screening Duration *</Label>
                  <button
                    type="button"
                    onClick={() => setShowInfo(!showInfo)}
                    className="w-4 h-4 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                    title="Duration information"
                  >
                    <Info className="w-3 h-3 text-white/70" />
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: "5", label: "5 mins" },
                    { value: "10", label: "10 mins" },
                    { value: "15", label: "15 mins" },
                    { value: "20", label: "20 mins" }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setDuration(option.value)
                        if (errors.duration) setErrors({ ...errors, duration: "" })
                      }}
                      className={`
                        p-4 rounded-lg border-2 transition-all text-center
                        ${duration === option.value
                          ? "bg-blue-500/30 border-blue-500/50 text-white shadow-md"
                          : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:border-white/30"
                        }
                      `}
                    >
                      <div className="font-semibold">{option.label}</div>
                    </button>
                  ))}
                </div>
                {errors.duration && <p className="text-red-400 text-xs">{errors.duration}</p>}
                {showInfo && (
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mt-2">
                    <p className="text-blue-200 text-sm">
                      The AI will try to end the meeting before it hits this duration limit. Sessions are typically 2-3 minutes shorter than the selected time.
                    </p>
                  </div>
                )}
              </div>

              <AgendaComponent
                agenda={agenda}
                onChange={setAgenda}
                placeholder="Add a talking point or question for this meeting."
                label="Agenda *"
              />
              {errors.agenda && <p className="text-red-400 text-xs">{errors.agenda}</p>}

              <div className="space-y-2">
                <Label className="text-white/90">Upload Candidates CSV *</Label>
                <CSVUploader
                  onFileUpload={handleCSVUpload}
                  expectedHeaders={["Name", "Phno", "Mail", "Resume", "Portfolio", "Linkedin"]}
                />
                {errors.csv && <p className="text-red-400 text-xs">{errors.csv}</p>}
                {candidates.length > 0 && (
                  <p className="text-green-400 text-sm">✓ {candidates.length} candidates loaded</p>
                )}
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setCurrentTab("list")}
                  variant="ghost"
                  className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateScreening}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
                >
                  Create Screening
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* DETAILS TAB */}
        {currentTab === "details" && selectedScreening && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Header with Back Button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentTab("list")}
                  className="text-white/80 hover:text-white hover:bg-white/10"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h1 className="text-3xl font-light tracking-tight text-white">{selectedScreening.name}</h1>
                  <p className="text-white/70 text-sm mt-1">{selectedScreening.jobTitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleSendInvitations}
                  disabled={sendingInvitations || selectedScreening.candidates.filter(c => c.status === "pending").length === 0}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sendingInvitations ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Invitations ({selectedScreening.candidates.filter(c => c.status === "pending").length})
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleEditScreening}
                  variant="ghost"
                  className="border border-white/20 text-white hover:bg-white/10"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>

            {/* Candidate Funnel */}
            <CandidateFunnel stages={getDefaultFunnelStages(selectedScreening.candidates)} />

            {/* Filters */}
            <div className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-4 flex items-center gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search candidates..."
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </div>
              <Select value={filterJob} onValueChange={setFilterJob}>
                <SelectTrigger className="w-[200px] bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Filter by job" />
                </SelectTrigger>
                <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                  <SelectItem value="all">All Jobs</SelectItem>
                  {mockJobPostings.map(job => (
                    <SelectItem key={job.id} value={job.id}>{job.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Candidates Table */}
            <div className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-white/90 font-medium">Name</TableHead>
                      <TableHead className="text-white/90 font-medium">Email</TableHead>
                      <TableHead className="text-white/90 font-medium">Phone</TableHead>
                      <TableHead className="text-white/90 font-medium">Resume</TableHead>
                      <TableHead className="text-white/90 font-medium">Portfolio</TableHead>
                      <TableHead className="text-white/90 font-medium">LinkedIn</TableHead>
                      <TableHead className="text-white/90 font-medium">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedCandidates.map((candidate, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <TableCell 
                          className="text-white font-medium cursor-pointer hover:text-blue-300 transition-colors"
                          onClick={() => openCandidateEdit(candidate, startIndex + index)}
                        >
                          {candidate.Name}
                        </TableCell>
                        <TableCell className="text-white/80">{candidate.Mail}</TableCell>
                        <TableCell className="text-white/80">{candidate.Phno}</TableCell>
                        <TableCell>
                          {candidate.Resume && (
                            <a
                              href={candidate.Resume}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                            >
                              <FileText className="w-4 h-4" />
                              <span>View</span>
                            </a>
                          )}
                        </TableCell>
                        <TableCell>
                          {candidate.Portfolio && (
                            <a
                              href={candidate.Portfolio}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                            >
                              <Globe className="w-4 h-4" />
                              <span>Visit</span>
                            </a>
                          )}
                        </TableCell>
                        <TableCell>
                          {candidate.Linkedin && (
                            <a
                              href={candidate.Linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm"
                            >
                              <Linkedin className="w-4 h-4" />
                              <span>Profile</span>
                            </a>
                          )}
                        </TableCell>
                        <TableCell>
                          <Select 
                            value={candidate.status} 
                            onValueChange={(value: Candidate["status"]) => updateCandidateStatus(index, value)}
                          >
                            <SelectTrigger className="w-[160px] bg-transparent border-white/20 text-white h-8 text-xs hover:bg-white/5">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                              <SelectItem value="pending">
                                {statusConfig.pending.label}
                              </SelectItem>
                              <SelectItem value="invitation-sent">
                                {statusConfig["invitation-sent"].label}
                              </SelectItem>
                              <SelectItem value="scheduled">
                                {statusConfig.scheduled.label}
                              </SelectItem>
                              <SelectItem value="screened">
                                {statusConfig.screened.label}
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-white/60">
                    Showing {startIndex + 1}-{Math.min(endIndex, filteredCandidates.length)} of {filteredCandidates.length} candidates
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-white/60">Per page:</span>
                    <Select value={itemsPerPage.toString()} onValueChange={(value) => {
                      setItemsPerPage(parseInt(value))
                      setCurrentPage(1)
                    }}>
                      <SelectTrigger className="w-[80px] h-8 bg-white/10 border-white/20 text-white text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-[#00172B]/95 border-white/20 text-white">
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="15">15</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                  >
                    Previous
                  </Button>
                  
                  {/* Page Numbers */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 rounded text-sm transition-colors ${
                          currentPage === page
                            ? "bg-blue-600 text-white"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="border border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* EDIT TAB */}
        {currentTab === "edit" && selectedScreening && (
          <EditScreeningForm
            screeningName={editScreeningName}
            setScreeningName={setEditScreeningName}
            selectedJob={editSelectedJob}
            setSelectedJob={setEditSelectedJob}
            agenda={editAgenda}
            setAgenda={setEditAgenda}
            duration={editDuration}
            setDuration={setEditDuration}
            aiInstructions={editAiInstructions}
            setAiInstructions={setEditAiInstructions}
            candidates={editCandidates}
            setCandidates={setEditCandidates}
            errors={errors}
            setErrors={setErrors}
            createFormTab={editFormTab}
            setCreateFormTab={setEditFormTab}
            showInfo={showInfo}
            setShowInfo={setShowInfo}
            mockJobPostings={mockJobPostings}
            handleCSVUpload={handleCSVUpload}
            handleCreateScreening={handleUpdateScreening}
            setCurrentTab={setCurrentTab}
            selectedScreening={selectedScreening}
            allCandidates={demoCandidates}
            openCandidateEdit={openCandidateEdit}
          />
        )}
      </AnimatePresence>
      
      {/* Candidate Edit Modal */}
      {editingCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-lg mx-4">
            <div className="rounded-2xl border border-white/20 bg-[#00172B]/95 backdrop-blur-xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-medium text-white">Edit Candidate</h3>
                <button
                  onClick={cancelCandidateEdit}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-name" className="text-white/90">Name *</Label>
                  <Input
                    id="edit-candidate-name"
                    value={editingCandidate.Name || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Name: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Enter candidate name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-email" className="text-white/90">Email *</Label>
                  <Input
                    id="edit-candidate-email"
                    type="email"
                    value={editingCandidate.Mail || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Mail: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Enter email address"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-phone" className="text-white/90">Phone</Label>
                  <Input
                    id="edit-candidate-phone"
                    value={editingCandidate.Phno || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Phno: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Enter phone number"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-resume" className="text-white/90">Resume URL</Label>
                  <Input
                    id="edit-candidate-resume"
                    value={editingCandidate.Resume || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Resume: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="https://example.com/resume.pdf"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-portfolio" className="text-white/90">Portfolio URL</Label>
                  <Input
                    id="edit-candidate-portfolio"
                    value={editingCandidate.Portfolio || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Portfolio: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="https://portfolio.example.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-candidate-linkedin" className="text-white/90">LinkedIn URL</Label>
                  <Input
                    id="edit-candidate-linkedin"
                    value={editingCandidate.Linkedin || ""}
                    onChange={(e) => setEditingCandidate({ ...editingCandidate, Linkedin: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 pt-6">
                <Button
                  onClick={cancelCandidateEdit}
                  variant="ghost"
                  className="flex-1 border border-white/20 text-white hover:bg-white/10 bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={saveCandidateEdit}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-blue-500/25"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
