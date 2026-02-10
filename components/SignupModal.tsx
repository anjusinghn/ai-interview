"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"

interface SignupModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SignupModal({ open, onOpenChange }: SignupModalProps) {
  const [fullName, setFullName] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [workEmail, setWorkEmail] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showMismatchDialog, setShowMismatchDialog] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const extractDomain = (email: string) => {
    return email.split("@")[1]?.toLowerCase() || ""
  }

  const validateFields = () => {
    const newErrors: Record<string, string> = {}

    if (fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters"
    }

    if (!companyName.trim()) {
      newErrors.companyName = "Company name is required"
    }

    if (!validateEmail(workEmail)) {
      newErrors.workEmail = "Please enter a valid email address"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleGoogleSignIn = async () => {
    if (!validateFields()) return

    setIsLoading(true)

    // Simulate a brief loading state
    setTimeout(async () => {
      // Store form data for post-auth processing
      if (typeof window !== "undefined") {
        localStorage.setItem("signup_data", JSON.stringify({
          fullName,
          companyName,
          workEmail
        }))
      }

      await signIn("google", { callbackUrl: "/dashboard" })
    }, 400)
  }

  const isFormValid = fullName.trim().length >= 2 && companyName.trim() && validateEmail(workEmail)

  const emailDomain = extractDomain(workEmail)
  const showDomainHint = workEmail && validateEmail(workEmail) && !emailDomain.includes("gmail") && !emailDomain.includes("yahoo") && !emailDomain.includes("hotmail")

  return (
