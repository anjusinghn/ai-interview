"use client"

import { useState, useCallback, DragEvent } from "react"
import { Upload, X, FileText, AlertCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface CSVUploaderProps {
  onFileUpload: (data: any[], headers: string[]) => void
  expectedHeaders?: string[]
  className?: string
}

export function CSVUploader({ onFileUpload, expectedHeaders = [], className }: CSVUploaderProps) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleDrag = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const validateHeaders = (headers: string[]): string[] => {
    const errors: string[] = []
    const normalizedHeaders = headers.map(h => h.toLowerCase().trim())
    
    expectedHeaders.forEach(expected => {
      if (!normalizedHeaders.includes(expected.toLowerCase())) {
        errors.push(`Missing required header: ${expected}`)
      }
    })
    
    return errors
  }

  const parseCSV = (text: string): { headers: string[], rows: any[] } => {
    const lines = text.split('\n').filter(line => line.trim())
    if (lines.length === 0) {
      throw new Error("CSV file is empty")
    }

    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''))
    const rows = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''))
      const row: any = {}
      headers.forEach((header, index) => {
        row[header] = values[index] || ''
      })
      return row
    })

    return { headers, rows }
  }

  const processFile = async (file: File) => {
    setIsProcessing(true)
    setErrors([])
    setUploadSuccess(false)

    try {
