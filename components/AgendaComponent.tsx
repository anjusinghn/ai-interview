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
