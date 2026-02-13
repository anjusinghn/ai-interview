"use client"

import { CandidateRanking, getMockRankedCandidates } from "../components/CandidateRanking"

export default function RankingsPage() {
  const rankedCandidates = getMockRankedCandidates()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-light tracking-tight text-white">Candidate Rankings</h1>
        <p className="text-white/70 text-sm mt-1">AI-powered candidate evaluation and recommendations</p>
      </div>

      <CandidateRanking candidates={rankedCandidates} />
    </div>
  )
}
