import type React from "react"
import type { Metadata } from "next"
import { Lexend } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Providers } from "./providers"

const lexend = Lexend({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL('https://saleslift.ai'),
  title: "Saleslift - AI that Leads Your Meetings, Not Just Logs Them",
  description:
    "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
  keywords: "AI sales rep, meeting assistant, autonomous host, sales automation, voice AI, AI sales calls, sales call automation, Google Meet AI, voice AI assistant for sales, AI that runs sales calls",
  authors: [{ name: "Saleslift Team" }],
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
    shortcut: "/logo.jpg",
  },
  openGraph: {
    title: "Saleslift - AI that Leads Your Meetings, Not Just Logs Them",
    description:
      "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/metadatalogo.png",
        width: 1200,
        height: 630,
        alt: "Saleslift Share Image",
      },
      {
        url: "/metalogo.png",
        width: 1200,
        height: 630,
        alt: "Saleslift Logo",
      },
    ],
