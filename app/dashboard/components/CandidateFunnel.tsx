"use client"

import { motion } from "framer-motion"
import { Users, Mail, Calendar, CheckCircle2, XCircle } from "lucide-react"

interface FunnelStage {
  id: string
  label: string
  count: number
  icon: any
  color: string
}

interface CandidateFunnelProps {
  stages: FunnelStage[]
}

export function CandidateFunnel({ stages }: CandidateFunnelProps) {
  const total = stages[0]?.count || 0

  return (
    <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl">
      <h2 className="text-xl font-light text-white mb-6">Candidate Funnel</h2>
      
      <div className="space-y-4">
        {stages.map((stage, index) => {
          const percentage = total > 0 ? (stage.count / total) * 100 : 0
          const Icon = stage.icon
          
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-2">
                <div
                  className="w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                  style={{ borderColor: stage.color, backgroundColor: `${stage.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: stage.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium">{stage.label}</span>
                    <span className="text-white/70 text-sm">
                      {stage.count} ({percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export function getDefaultFunnelStages(candidates: any[]) {
  return [
    {
      id: "invited",
      label: "Invited",
      count: candidates.length,
      icon: Users,
      color: "#3B82F6"
    },
    {
      id: "invitation-sent",
      label: "Interview Scheduled",
      count: candidates.filter(c => c.status === "invitation-sent" || c.status === "scheduled").length,
      icon: Calendar,
      color: "#8B5CF6"
    },
    {
      id: "screened",
      label: "Interview Completed",
      count: candidates.filter(c => c.status === "screened").length,
      icon: CheckCircle2,
      color: "#10B981"
    },
    {
      id: "shortlisted",
      label: "Shortlisted",
      count: candidates.filter(c => c.status === "shortlisted").length,
      icon: CheckCircle2,
      color: "#F59E0B"
    },
    {
      id: "rejected",
      label: "Rejected",
      count: candidates.filter(c => c.status === "rejected").length,
      icon: XCircle,
      color: "#EF4444"
    }
  ]
}
