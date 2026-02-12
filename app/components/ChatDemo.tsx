"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"

export default function ChatDemo() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentTime, setCurrentTime] = useState("00:00")

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date()
      const minutes = now.getMinutes().toString().padStart(2, "0")
      const seconds = now.getSeconds().toString().padStart(2, "0")
      setCurrentTime(`${minutes}:${seconds}`)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="px-4 pb-16 md:pb-24">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">AI</span>
              </div>
              <span className="text-sm text-gray-600">{currentTime}</span>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                Ask AI
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                ⌘K
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setIsVisible(!isVisible)}
              >
                {isVisible ? "Show/Hide" : "Show/Hide"}
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
