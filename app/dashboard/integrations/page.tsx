"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Video, Calendar, Linkedin, Mail, Database, Check, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Integration {
  id: string
  name: string
  description: string
  icon: any
  color: string
  connected: boolean
  category: string
}

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "google-meet",
      name: "Google Meet",
      description: "Conduct video interviews seamlessly",
      icon: Video,
      color: "#4285F4",
      connected: true,
      category: "video"
    },
    {
      id: "google-calendar",
      name: "Google Calendar",
      description: "Automated interview scheduling",
      icon: Calendar,
      color: "#EA4335",
      connected: true,
      category: "calendar"
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      description: "Enrich candidate profiles automatically",
      icon: Linkedin,
      color: "#0A66C2",
      connected: false,
      category: "enrichment"
    },
    {
      id: "gmail",
      name: "Gmail",
      description: "Send branded candidate communications",
      icon: Mail,
      color: "#EA4335",
      connected: true,
      category: "email"
    },
    {
      id: "ats",
      name: "ATS Integration",
      description: "Sync with your existing ATS system",
      icon: Database,
      color: "#8B5CF6",
      connected: false,
      category: "ats"
    }
  ])

  const toggleConnection = (id: string) => {
    setIntegrations(prev =>
      prev.map(int =>
        int.id === id ? { ...int, connected: !int.connected } : int
      )
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-white">Integrations</h1>
        <p className="text-white/70 text-sm mt-1">Connect your favorite tools and streamline workflows</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((integration, index) => {
          const Icon = integration.icon
          
          return (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-lg border-2 flex items-center justify-center"
                    style={{ borderColor: integration.color, backgroundColor: `${integration.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: integration.color }} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{integration.name}</h3>
                    <p className="text-white/60 text-sm">{integration.description}</p>
                  </div>
                </div>
              </div>
              
