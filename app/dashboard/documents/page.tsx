"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { UploadCloud } from "lucide-react"

type Doc = {
  id: string
  title: string
  body: string
  source?: "manual" | "upload"
  filename?: string
  type?: string
  size?: number
  uploadedAt?: string
  error?: string | null
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Doc[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      const d = localStorage.getItem("sl_docs")
      if (d) setDocs(JSON.parse(d))
    } catch {}
  }, [])

  const saveDocs = (next: Doc[]) => {
    setDocs(next)
    try {
      localStorage.setItem("sl_docs", JSON.stringify(next))
    } catch {}
  }

  // Manual add removed: uploads only

  const remove = (id: string) => {
    const next = docs.filter((d) => d.id !== id)
    saveDocs(next)
  }

  const accept = useMemo(
    () => [".txt", ".md", ".markdown", ".json", ".csv", ".pdf", ".docx"].join(","),
    []
  )

  const readTextFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const text = typeof reader.result === "string" ? reader.result : ""
        const limit = 200_000 // 200KB soft limit
        resolve(text.length > limit ? text.slice(0, limit) + "\n\n…\n[Truncated]" : text)
      }
      reader.onerror = () => reject(new Error("Failed to read file"))
      reader.readAsText(file)
    })
  }

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const newDocs: Doc[] = []
    for (const file of Array.from(files)) {
      try {
        const ext = file.name.split(".").pop()?.toLowerCase() || ""
        const canReadText =
          file.type.startsWith("text/") || ["md", "markdown", "json", "csv", "txt"].includes(ext)
        let content = ""
        let error: string | null = null
