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
            <clipPath id="docClip"><rect x="0" y="0" rx="16" ry="16" width="100%" height="100%"/></clipPath>
          </defs>
          <g clipPath="url(#docClip)">
            <path d="M0,120 C60,95 120,145 180,120 C240,95 300,145 360,120 C420,95 480,145 540,120 C600,95 660,145 720,120 L720,160 L0,160 Z" fill="url(#docWave1)">
              <animate attributeName="transform" attributeType="XML" type="translate" from="-60 0" to="0 0" dur="12s" repeatCount="indefinite"/>
            </path>
            <path d="M0,136 C60,111 120,160 180,136 C240,111 300,160 360,136 C420,111 480,160 540,136 C600,111 660,160 720,136 L720,160 L0,160 Z" fill="url(#docWave2)">
              <animate attributeName="transform" attributeType="XML" type="translate" from="0 0" to="60 0" dur="13s" repeatCount="indefinite"/>
            </path>
          </g>
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center gap-4">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="group relative inline-flex items-center gap-3 rounded-2xl px-5 py-3 border border-white/25 bg-white/10 hover:bg-white/15 transition-all shadow-lg"
          >
            <span className="relative">
              <span className="absolute inset-0 rounded-xl blur-md bg-blue-400/30 opacity-0 group-hover:opacity-100 transition" />
              <UploadCloud className="w-5 h-5 text-white/90" />
            </span>
            <span className="text-white font-semibold">Upload documents</span>
            <span className="text-white/70 text-xs">TXT, MD, CSV, JSON, PDF, DOCX</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <p className="text-white/70 text-xs">or drag & drop here</p>
        </div>
      </div>

      {/* Manual add removed per request */}

      {docs.length > 0 && (
        <div className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-4">
            {docs.map((d) => (
              <div key={d.id} className="rounded-lg border border-white/15 bg-white/5 p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm truncate pr-2">
                    {d.title}
                    {d.filename ? <span className="ml-2 text-white/50 text-[11px]">({d.filename})</span> : null}
                  </h4>
                  <button onClick={() => remove(d.id)} className="text-white/70 hover:text-white text-xs border border-white/20 rounded px-2 py-1">
                    Remove
                  </button>
                </div>
                {d.error && (
                  <p className="text-red-300 text-xs mb-2">{d.error}</p>
                )}
                <p className="text-white/80 text-sm whitespace-pre-wrap max-h-40 overflow-auto">
                  {d.body || ""}
                </p>
                {d.size !== undefined && (
                  <p className="text-white/50 text-[11px] mt-2">
                    {d.type || ""} · {(d.size / 1024).toFixed(1)} KB
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
