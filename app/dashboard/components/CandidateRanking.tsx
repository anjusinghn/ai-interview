"use client"

import { motion } from "framer-motion"
import { Award, TrendingUp, MessageSquare, Users, Briefcase, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface CandidateScore {
  name: string
  email: string
  overallScore: number
  scores: {
    jobMatch: number
    technicalCompetency: number
    softSkills: number
    culturalFit: number
  }
  recommendation: "strong-hire" | "hire" | "maybe" | "pass"
  highlights: string[]
  confidence: "high" | "medium" | "low"
}

interface CandidateRankingProps {
  candidates: CandidateScore[]
}

export function CandidateRanking({ candidates }: CandidateRankingProps) {
  const sortedCandidates = [...candidates].sort((a, b) => b.overallScore - a.overallScore)

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case "strong-hire": return { bg: "bg-green-500/20", border: "border-green-500/50", text: "text-green-400" }
      case "hire": return { bg: "bg-blue-500/20", border: "border-blue-500/50", text: "text-blue-400" }
      case "maybe": return { bg: "bg-yellow-500/20", border: "border-yellow-500/50", text: "text-yellow-400" }
      case "pass": return { bg: "bg-red-500/20", border: "border-red-500/50", text: "text-red-400" }
      default: return { bg: "bg-white/10", border: "border-white/20", text: "text-white/70" }
    }
  }

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case "high": return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">High Confidence</Badge>
      case "medium": return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Medium</Badge>
      case "low": return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Low</Badge>
      default: return null
    }
  }

  return (
    <div className="rounded-2xl border border-white/20 bg-[#00172B]/90 backdrop-blur-xl p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center">
            <Award className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h2 className="text-xl font-light text-white">Candidate Rankings</h2>
            <p className="text-white/60 text-sm">AI-scored and ranked by fit</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {sortedCandidates.map((candidate, index) => {
          const colors = getRecommendationColor(candidate.recommendation)
          const rankColors = index === 0 ? "bg-yellow-500/20 border-yellow-500 text-yellow-400" :
                            index === 1 ? "bg-gray-300/20 border-gray-300 text-gray-300" :
                            index === 2 ? "bg-orange-600/20 border-orange-600 text-orange-400" :
                            "bg-white/10 border-white/30 text-white/70"
          
          return (
            <motion.div
              key={candidate.email}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl border ${colors.border} ${colors.bg} p-5`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full border-2 ${rankColors} flex items-center justify-center font-bold text-sm`}>
                    #{index + 1}
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-lg">{candidate.name}</h3>
                    <p className="text-white/60 text-sm">{candidate.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getConfidenceBadge(candidate.confidence)}
                  <div className="text-right">
                    <div className="text-3xl font-light text-white">{candidate.overallScore}</div>
                    <div className="text-white/60 text-xs">Overall Score</div>
                  </div>
                </div>
              </div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-white/70 text-xs">Job Match</span>
                  </div>
                  <div className="text-white font-medium">{candidate.scores.jobMatch}/10</div>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-white/70 text-xs">Technical</span>
                  </div>
                  <div className="text-white font-medium">{candidate.scores.technicalCompetency}/10</div>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <MessageSquare className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-white/70 text-xs">Soft Skills</span>
                  </div>
                  <div className="text-white font-medium">{candidate.scores.softSkills}/10</div>
                </div>
                <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-3.5 h-3.5 text-orange-400" />
                    <span className="text-white/70 text-xs">Culture Fit</span>
                  </div>
                  <div className="text-white font-medium">{candidate.scores.culturalFit}/10</div>
                </div>
              </div>

              {/* Highlights */}
              {candidate.highlights.length > 0 && (
                <div>
                  <p className="text-white/70 text-xs mb-2 font-medium">Key Highlights:</p>
                  <ul className="space-y-1">
                    {candidate.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-white/80 text-sm flex items-start gap-2">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendation */}
              <div className={`mt-4 pt-4 border-t ${colors.border}`}>
                <div className="flex items-center justify-between">
                  <span className="text-white/70 text-sm">Recommendation:</span>
                  <span className={`${colors.text} font-semibold capitalize`}>
                    {candidate.recommendation.replace("-", " ")}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
