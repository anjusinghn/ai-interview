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
                ⌘ \
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
                <Settings size={16} />
              </Button>
            </div>
          </div>

          {/* Chat Content */}
          <div className="p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">AI</span>
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-600 mb-2">AI Response</div>
                <div className="text-gray-800 leading-relaxed">
                  <p className="mb-4">
                    I can see you're currently viewing the Cluely website homepage. The AI assistant that monitors your
                    screen and audio to provide contextual help before you even ask for it.
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">What is Cluely?</h4>
                    <p className="text-gray-700 mb-3">
                      Cluely is a proactive AI assistant. Unlike traditional AI chatbots where you need to actively ask
                      questions, Cluely runs in the background, continuously observing your screen content and listening
                      to your audio to provide relevant assistance in real-time.
                    </p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
                    <ul className="list-decimal list-inside text-gray-700 space-y-1">
                      <li>Screen monitoring: Cluely can see what's on your screen and understand the context</li>
                      <li>Audio listening: It recognizes your calls and conversations</li>
                      <li>Proactive assistance: Provides help without being asked</li>
                      <li>Meeting support: Assists during meetings and sales calls</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
