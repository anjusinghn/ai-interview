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
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Company</label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Acme Inc."
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Work mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@acme.com"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 0100"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-white/80 mb-2">Logo URL</label>
            <input
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://.../logo.png"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40"
            />
            {logoUrl && (
              <div className="mt-3 flex items-center gap-3">
                <img src={logoUrl} alt="Logo preview" className="w-10 h-10 rounded bg-white/10 border border-white/10 object-contain" />
                <span className="text-xs text-white/70">Preview</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={save} className="px-4 py-2 rounded-lg border border-white/30 bg-white/20 hover:bg-white/30 text-sm font-semibold">
            Save changes
          </button>
          {saved && <span className="text-green-300 text-sm">Saved</span>}
        </div>
      </div>

      {/* Data actions */}
      <div className="bg-[#00172B]/90 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4">
        <div>
          <h3 className="text-sm font-semibold mb-2">Data</h3>
          <button onClick={reset} className="px-4 py-2 rounded-lg border border-white/30 bg-white/20 hover:bg-white/30 text-sm font-semibold">
            Reset all local data
          </button>
        </div>
      </div>
    </div>
  )
}
