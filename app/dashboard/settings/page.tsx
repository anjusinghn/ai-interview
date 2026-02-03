"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAppStore, appActions } from "@/store/appStore"

export default function SettingsPage() {
  const router = useRouter()
  const profile = useAppStore(s => s.profile)

  const [fullName, setFullName] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [logoUrl, setLogoUrl] = useState("")
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setFullName(profile.fullName || "")
    setCompanyName(profile.companyName || "")
    setEmail(profile.email || "")
    setPhone(profile.phone || "")
    setLogoUrl(profile.logoUrl || "")
  }, [profile])

  const save = () => {
    appActions.setProfile({ fullName, companyName, email, phone, logoUrl })
    setSaved(true)
    setTimeout(() => setSaved(false), 1200)
  }

  const reset = () => {
    if (typeof window === "undefined") return
    const ok = window.confirm("Reset local data and restart onboarding?")
    if (!ok) return
    try {
      localStorage.removeItem("sl_profile")
      localStorage.removeItem("sl_assistant")
      localStorage.removeItem("sl_testcall_done")
      localStorage.removeItem("sl_kb_data")
      localStorage.removeItem("sl_docs")
    } catch {}
    router.replace("/onboard")
  }

  return (
    <div className="space-y-4">
      <div className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
        <h2 className="text-xl font-light mb-1">Settings</h2>
        <p className="text-white/70 text-sm">Manage workspace preferences and data.</p>
      </div>

      {/* Profile & org info */}
      <div className="glass-card bg-[#00172B]/60 border border-white/20 rounded-2xl p-6 shadow-2xl space-y-5">
        <h3 className="text-sm font-semibold">Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Full name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
