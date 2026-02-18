"use client"

import { motion } from "framer-motion"
import { TrendingUp, Clock, Users, Target, CheckCircle2, XCircle, Award, Calendar } from "lucide-react"

interface MetricCard {
  title: string
  value: string | number
  change?: string
  icon: any
  color: string
}

export default function AnalyticsPage() {
  const metrics: MetricCard[] = [
    {
      title: "Time to Hire",
      value: "12 days",
      change: "-15%",
      icon: Clock,
      color: "#3B82F6"
    },
    {
      title: "Interview Completion Rate",
      value: "87%",
      change: "+12%",
      icon: CheckCircle2,
      color: "#10B981"
    },
    {
      title: "No-Show Rate",
      value: "8%",
      change: "-5%",
      icon: XCircle,
      color: "#EF4444"
    },
    {
      title: "Avg Candidate Score",
      value: "7.8/10",
      change: "+0.4",
      icon: Award,
      color: "#F59E0B"
    },
    {
      title: "Active Screenings",
      value: "12",
      icon: Users,
      color: "#8B5CF6"
    },
    {
      title: "Total Candidates",
      value: "248",
      icon: Target,
      color: "#06B6D4"
    }
  ]

  const roleMetrics = [
    { role: "Senior Frontend Developer", avgScore: 8.2, candidates: 45, hired: 3 },
    { role: "Backend Engineer", avgScore: 7.9, candidates: 38, hired: 2 },
    { role: "Product Designer", avgScore: 7.5, candidates: 28, hired: 2 },
    { role: "DevOps Engineer", avgScore: 8.0, candidates: 22, hired: 1 }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-white">Analytics & Reporting</h1>
        <p className="text-white/70 text-sm mt-1">Track recruitment metrics and performance</p>
