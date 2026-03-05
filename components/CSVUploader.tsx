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
      const text = await file.text()
      const { headers, rows } = parseCSV(text)

      // Validate headers
      const headerErrors = validateHeaders(headers)
      if (headerErrors.length > 0) {
        setErrors(headerErrors)
        setIsProcessing(false)
        return
      }

      // Validate data (basic checks)
      const dataErrors: string[] = []
      rows.forEach((row, index) => {
        // Check for email validity if Mail field exists
        if (row.Mail && !row.Mail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
          dataErrors.push(`Row ${index + 2}: Invalid email format`)
        }
        // Check for URL validity if Portfolio/LinkedIn exists
        ;['Portfolio', 'Linkedin'].forEach(field => {
          if (row[field] && !row[field].match(/^https?:\/\/.+/)) {
            dataErrors.push(`Row ${index + 2}: Invalid ${field} URL`)
          }
        })
      })

      if (dataErrors.length > 0) {
        setErrors(dataErrors.slice(0, 5)) // Show first 5 errors
        if (dataErrors.length > 5) {
          setErrors(prev => [...prev, `...and ${dataErrors.length - 5} more errors`])
        }
        setIsProcessing(false)
        return
      }

      // Success
      onFileUpload(rows, headers)
      setUploadSuccess(true)
      setTimeout(() => setUploadSuccess(false), 3000)
    } catch (error) {
      setErrors([error instanceof Error ? error.message : "Failed to parse CSV file"])
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile)
        processFile(droppedFile)
      } else {
        setErrors(["Please upload a CSV file"])
      }
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      setFile(selectedFile)
      processFile(selectedFile)
    }
