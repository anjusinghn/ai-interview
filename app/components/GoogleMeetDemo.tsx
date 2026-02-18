"use client"

import { Button } from "@/components/ui/button"
import { Mic, MicOff, Video, PhoneOff, Users, MessageSquare, Hand, MoreVertical, Info } from "lucide-react"

export default function GoogleMeetDemo() {
  return (
    <section className="px-4 pb-16 md:pb-24">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        {/* Meet Header */}
        <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-gray-800">Cluely Meet Demo</h2>
            <Button variant="ghost" size="icon" className="text-gray-500 hover:bg-gray-100 rounded-full">
              <Info size={18} />
            </Button>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">10:30 AM</span>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-full">
              <Users size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-full">
              <MessageSquare size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 hover:bg-gray-100 rounded-full">
              <MoreVertical size={20} />
            </Button>
          </div>
        </div>

        {/* Video Grid */}
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 min-h-[400px] bg-gray-100">
          {/* Participant 1 */}
          <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video flex items-center justify-center text-white text-2xl font-bold shadow-sm">
            <img
              src="/placeholder.svg?height=200&width=300"
              alt="Participant 1"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />
            <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded-md text-sm">Alice</div>
            <div className="absolute top-2 right-2 bg-black/60 p-1 rounded-full">
              <Mic size={16} className="text-white" />
            </div>
          </div>

