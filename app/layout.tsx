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
  },
  twitter: {
    card: "summary_large_image",
    title: "Saleslift - AI that Leads Your Meetings, Not Just Logs Them",
    description:
      "Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and books next steps—all in real time.",
    images: ["/metadatalogo.png", "/metalogo.png"],
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
        <script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Saleslift",
              "url": "https://saleslift.ai",
              "logo": "https://saleslift.ai/metalogo.png",
              "sameAs": [
                "https://www.linkedin.com/company/salesliftai",
                "https://www.instagram.com/salesliftai"
              ]
            })
          }}
        />
      </head>
      <body className={lexend.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
