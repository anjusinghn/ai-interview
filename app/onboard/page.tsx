"use client"

import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { appActions } from "@/store/appStore"

export default function OnboardPage() {
  const router = useRouter()
  const [companyName, setCompanyName] = useState("")
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  useEffect(() => {
    document.title = "Rapid Onboard • Saleslift"
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const profile = { companyName, fullName, email }
    appActions.setProfile(profile)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen ocean-bg flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl">
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-light text-white text-center">Rapid Onboard</h1>
          <p className="text-white/70 text-sm text-center mt-2">Create your workspace in under a minute</p>
        </div>

        <form className="p-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Company name</label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Inc."
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Your name</label>
