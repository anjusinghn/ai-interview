"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Send } from "lucide-react"
import { Patrick_Hand } from "next/font/google"

const emailHand = Patrick_Hand({ subsets: ["latin"], weight: "400" })

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const openCalendly = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({
        url: 'https://calendly.com/rishivhavle21/15-mins-demo',
      })
    }
  }

  return (
    <section className="relative py-20 md:py-28 overflow-hidden ocean-bg" ref={ref}>

      <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto bg-white/8 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {isInView && (
            <motion.div
              initial={{ x: 8, y: -12, rotate: -8, opacity: 0.95, scale: 0.9 }}
              animate={{
