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
              
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                {integration.connected ? (
                  <div className="flex items-center gap-2 text-green-400 text-sm">
                    <Check className="w-4 h-4" />
                    <span>Connected</span>
                  </div>
                ) : (
                  <span className="text-white/60 text-sm">Not connected</span>
                )}
                
                <div className="flex items-center gap-2">
                  {integration.connected && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-white/70 hover:text-white hover:bg-white/10"
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant={integration.connected ? "ghost" : "default"}
                    onClick={() => toggleConnection(integration.id)}
                    className={integration.connected 
                      ? "border border-white/20 text-white hover:bg-white/10 bg-transparent"
                      : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                    }
                  >
                    {integration.connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-6"
      >
        <h3 className="text-blue-300 font-medium mb-2">Secure & Compliant</h3>
        <p className="text-blue-200/80 text-sm">
          All integrations are encrypted and require permission-based access. We are GDPR and SOC 2 compliant, 
          ensuring your data and candidates' information remain secure.
        </p>
      </motion.div>
    </div>
  )
}
