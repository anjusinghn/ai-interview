"use client"

import { useState } from "react"
import * as React from "react"
import { IconPlus, IconTrash, IconLink } from "@tabler/icons-react"
import { Lexend } from "next/font/google"

const lexed = Lexend({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

interface AgendaItem {
  text: string
  questions: string[]
}

interface AgendaComponentProps {
  agenda: string[]
  onChange: (agenda: string[]) => void
  placeholder?: string
  label?: string
}

export function AgendaComponent({
  agenda,
  onChange,
  placeholder = "Add a talking point or question for this meeting.",
  label = "Agenda"
}: AgendaComponentProps) {
  const [agendaItems, setAgendaItems] = useState<AgendaItem[]>(
    agenda.map(text => ({ text, questions: [] }))
  )

  // Sync with parent agenda changes
  React.useEffect(() => {
    setAgendaItems(agenda.map(text => ({ text, questions: [] })))
  }, [agenda.length])

  // Update parent when agenda items change
  React.useEffect(() => {
    onChange(agendaItems.map(item => item.text).filter(text => text.trim() !== ""))
  }, [agendaItems, onChange])

  const addAgendaItem = () => {
    setAgendaItems([...agendaItems, { text: "", questions: [] }])
  }

  const updateAgendaItem = (index: number, text: string) => {
    const updated = [...agendaItems]
    updated[index].text = text
    setAgendaItems(updated)
  }

  const removeAgendaItem = (index: number) => {
    setAgendaItems(agendaItems.filter((_, i) => i !== index))
  }

  const addQuestion = (agendaIndex: number) => {
    const updated = [...agendaItems]
    updated[agendaIndex].questions.push("")
    setAgendaItems(updated)
  }

  const updateQuestion = (agendaIndex: number, questionIndex: number, question: string) => {
    const updated = [...agendaItems]
    updated[agendaIndex].questions[questionIndex] = question
    setAgendaItems(updated)
  }

  const removeQuestion = (agendaIndex: number, questionIndex: number) => {
    const updated = [...agendaItems]
    updated[agendaIndex].questions.splice(questionIndex, 1)
    setAgendaItems(updated)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <label className="block text-xs md:text-sm font-medium text-white/80">{label}</label>
        {agendaItems.length > 0 && (
          <button
            type="button"
            onClick={() => setAgendaItems([])}
            className="text-[11px] md:text-xs text-white/60 hover:text-white/90"
          >
            Clear all
          </button>
        )}
      </div>

      {agendaItems.length === 0 ? (
        <div className="border border-dashed border-white/15 rounded-xl bg-white/[0.03] px-4 py-4 text-xs text-white/70 flex items-center justify-between gap-3">
          <span>No agenda items yet. Click Add to outline the talking points you want covered.</span>
          <button
            type="button"
            onClick={addAgendaItem}
            title="Add first agenda item"
            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 border border-white/20 bg-white/10 text-white/90 hover:bg-white/20 transition-colors"
          >
            <IconPlus className="h-4 w-4" />
            Add
          </button>
        </div>
      ) : (
        <div className="flex gap-6">
          {/* Left side: Agenda items */}
          <div className="flex-1 space-y-3">
            <h4 className="text-sm font-medium text-white/90">Agenda Items</h4>
            {agendaItems.map((item, idx) => (
              <div
                key={`agenda-${idx}`}
                className="flex items-start gap-3 p-3 rounded-lg bg-[#041a30]/85 border border-white/10 relative"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-500/20 border border-blue-500/30 text-xs font-semibold text-blue-300">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <textarea
                    value={item.text}
                    onChange={(e) => updateAgendaItem(idx, e.target.value)}
                    placeholder={placeholder}
                    rows={2}
                    className={[lexed.className, "w-full resize-none rounded-md border border-white/15 bg-white/10 px-2 py-1 text-sm text-white placeholder-white/45 focus:border-blue-500/50 focus:outline-none backdrop-blur-sm"].join(" ")}
                  />
                </div>
                <div className="flex items-center gap-1">
                  {agendaItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAgendaItem(idx)}
                      className="inline-flex items-center justify-center rounded-full p-1.5 text-white/50 hover:text-red-200 hover:bg-red-400/10 transition-colors"
                      title="Remove"
                    >
                      <IconTrash className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                {/* Remove connection line */}
              </div>
            ))}
            <button
              type="button"
              onClick={addAgendaItem}
              className="w-full py-2 border border-dashed border-white/20 rounded-lg text-white/60 hover:text-white hover:border-white/40 transition-colors text-sm"
            >
              + Add Agenda Item
            </button>
          </div>

          {/* Right side: Questions cards */}
          <div className="w-72 space-y-2">
            <h4 className="text-sm font-medium text-white/90 mb-3">Follow-up Questions</h4>
            {agendaItems.map((item, agendaIdx) => (
              <div key={`questions-${agendaIdx}`} className="space-y-1">
                <div className="text-xs text-white/60 mb-1">
                  Agenda #{agendaIdx + 1}: {item.text.slice(0, 25)}{item.text.length > 25 ? '...' : ''}
                </div>
                {item.questions.length > 0 ? (
                  <div className="space-y-1">
                    {item.questions.map((question, questionIdx) => (
                      <div
                        key={`question-${agendaIdx}-${questionIdx}`}
                        className="flex items-start gap-2 p-2 rounded bg-white/5 border border-white/10"
                      >
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/10 border border-white/20 text-[10px] font-semibold text-white/70 mt-0.5">
                          {questionIdx + 1}
                        </span>
                        <textarea
                          value={question}
                          onChange={(e) => updateQuestion(agendaIdx, questionIdx, e.target.value)}
                          placeholder="Add a follow-up question..."
                          rows={1}
                          className="flex-1 resize-none rounded border-0 bg-transparent px-1 py-0.5 text-xs text-white placeholder-white/45 focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                        />
                        <button
                          type="button"
                          onClick={() => removeQuestion(agendaIdx, questionIdx)}
                          className="inline-flex items-center justify-center rounded-full p-0.5 text-white/50 hover:text-red-200 hover:bg-red-400/10 transition-colors mt-0.5"
                          title="Remove question"
                        >
                          <IconTrash className="h-2.5 w-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
                <button
                  type="button"
                  onClick={() => addQuestion(agendaIdx)}
                  className="w-full py-1 text-xs border border-dashed border-white/20 rounded text-white/50 hover:text-white hover:border-white/40 transition-colors"
                >
                  + Add Question
                </button>
              </div>
            ))}
            {agendaItems.length === 0 && (
              <div className="text-center py-4 text-white/50 text-xs">
                Add agenda items to see questions here
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
