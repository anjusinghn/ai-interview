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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          const isPositive = metric.change?.startsWith("+")
          const isNegative = metric.change?.startsWith("-")
          
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-lg border-2 flex items-center justify-center"
                  style={{ borderColor: metric.color, backgroundColor: `${metric.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: metric.color }} />
                </div>
                {metric.change && (
                  <span
                    className={`text-sm font-medium ${
                      isPositive ? "text-green-400" : isNegative ? "text-red-400" : "text-white/70"
                    }`}
                  >
                    {metric.change}
                  </span>
                )}
              </div>
              <p className="text-white/70 text-sm mb-1">{metric.title}</p>
              <p className="text-3xl font-light text-white">{metric.value}</p>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-light text-white">Funnel Velocity</h2>
          <Calendar className="w-5 h-5 text-white/60" />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-white/10">
            <span className="text-white/70">Invitation → Scheduled</span>
            <span className="text-white font-medium">2.3 days</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-white/10">
            <span className="text-white/70">Scheduled → Completed</span>
            <span className="text-white font-medium">1.8 days</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-white/10">
            <span className="text-white/70">Completed → Shortlisted</span>
            <span className="text-white font-medium">3.2 days</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-white/70">Shortlisted → Hired</span>
            <span className="text-white font-medium">5.5 days</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl"
      >
        <h2 className="text-xl font-light text-white mb-6">Performance by Role</h2>
        <div className="space-y-4">
          {roleMetrics.map((role, index) => (
            <div
              key={index}
              className="rounded-lg border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-medium">{role.role}</h3>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-white/70">
                    Avg Score: <span className="text-white font-medium">{role.avgScore}</span>
                  </span>
                  <span className="text-white/70">
                    Candidates: <span className="text-white font-medium">{role.candidates}</span>
                  </span>
                  <span className="text-green-400 font-medium">
                    {role.hired} Hired
                  </span>
                </div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                  style={{ width: `${(role.avgScore / 10) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl"
      >
        <h2 className="text-xl font-light text-white mb-6">AI Confidence Levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4">
            <p className="text-green-400 text-sm mb-2">High Confidence</p>
            <p className="text-3xl font-light text-white">156</p>
            <p className="text-white/60 text-xs mt-1">Candidates</p>
          </div>
          <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-4">
            <p className="text-yellow-400 text-sm mb-2">Medium Confidence</p>
            <p className="text-3xl font-light text-white">72</p>
            <p className="text-white/60 text-xs mt-1">Candidates</p>
          </div>
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-red-400 text-sm mb-2">Low Confidence</p>
            <p className="text-3xl font-light text-white">20</p>
            <p className="text-white/60 text-xs mt-1">Candidates</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
