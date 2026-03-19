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
  }

  const removeFile = () => {
    setFile(null)
    setErrors([])
    setUploadSuccess(false)
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200",
          dragActive
            ? "border-blue-400 bg-blue-400/10"
            : "border-white/20 bg-white/5 hover:border-white/30 hover:bg-white/10",
          file && "border-white/30 bg-white/10"
        )}
      >
        <input
          type="file"
          id="csv-upload"
          accept=".csv"
          onChange={handleFileInput}
          className="hidden"
        />

        {!file ? (
          <label htmlFor="csv-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 mx-auto mb-4 text-white/60" />
            <p className="text-white/90 font-medium mb-2">
              Drag and drop CSV file here
            </p>
            <p className="text-white/60 text-sm mb-4">or click to browse</p>
            <Button
              type="button"
              variant="secondary"
              className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('csv-upload')?.click()
              }}
            >
              Choose File
            </Button>
          </label>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-400" />
              <div className="text-left">
                <p className="text-white font-medium">{file.name}</p>
                <p className="text-white/60 text-sm">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Remove file"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          </motion.div>
        )}

        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-[#00172B]/90 backdrop-blur-sm rounded-xl flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-2" />
              <p className="text-white/90 text-sm">Processing CSV...</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Example CSV tooltip */}
      {!file && expectedHeaders.length > 0 && (
        <div className="text-xs text-white/60 bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="font-medium text-white/80 mb-1">Expected headers:</p>
          <p className="font-mono">{expectedHeaders.join(', ')}</p>
        </div>
      )}

      {/* Success message */}
      <AnimatePresence>
        {uploadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-green-400 bg-green-400/10 border border-green-400/20 rounded-lg p-3"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span className="text-sm font-medium">CSV uploaded successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error messages */}
      <AnimatePresence>
        {errors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            {errors.map((error, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg p-3"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
