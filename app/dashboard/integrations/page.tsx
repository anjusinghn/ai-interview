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
