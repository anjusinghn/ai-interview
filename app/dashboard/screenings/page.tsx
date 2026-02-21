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
