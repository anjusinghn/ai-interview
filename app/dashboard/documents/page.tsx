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
        if (canReadText) {
          content = await readTextFile(file)
        } else {
          content = "[Preview not available for this file type. Stored metadata only.]"
          error = ext === "pdf" || ext === "docx" ? null : "Unsupported file type"
        }
        newDocs.push({
          id: crypto.randomUUID(),
          title: file.name.replace(/\.[^.]+$/, ""),
          body: content,
          source: "upload",
          filename: file.name,
          type: file.type || ext,
          size: file.size,
          uploadedAt: new Date().toISOString(),
          error,
        })
      } catch (e) {
        newDocs.push({
          id: crypto.randomUUID(),
          title: "Upload failed",
          body: "",
          source: "upload",
          error: (e as Error)?.message || "Unknown error",
        })
      }
    }
    if (newDocs.length) saveDocs([...newDocs, ...docs])
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => setIsDragging(false)

  return (
    <div className="space-y-4">
      {/* Title/description removed per request */}

      {/* Fancy upload button + dropzone */}
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={
          "glass-card relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl p-6 md:p-8 bg-[#00172B]/60 " +
          (isDragging ? " ring-2 ring-blue-300/60" : "")
        }
      >
        <svg
          viewBox="0 0 720 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
        >
          <defs>
            <linearGradient id="docWave1" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
              <stop offset="100%" stopColor="rgba(147,197,253,0.35)" />
            </linearGradient>
            <linearGradient id="docWave2" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="rgba(59,130,246,0.35)" />
              <stop offset="100%" stopColor="rgba(147,197,253,0.22)" />
            </linearGradient>
