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
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md bg-[#00172B]/95 border-white/20 backdrop-blur-xl text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light tracking-tight">Get Started</DialogTitle>
          </DialogHeader>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 mt-4"
          >
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-white/90">Full Name</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value)
                  if (errors.fullName) {
                    setErrors({ ...errors, fullName: "" })
                  }
                }}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/40"
                placeholder="John Doe"
                autoComplete="name"
              />
              <AnimatePresence>
                {errors.fullName && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-xs"
                  >
                    {errors.fullName}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-white/90">Company Name</Label>
              <Input
                id="companyName"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value)
                  if (errors.companyName) {
                    setErrors({ ...errors, companyName: "" })
                  }
                }}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/40"
                placeholder="Acme Inc."
                autoComplete="organization"
              />
              <AnimatePresence>
                {errors.companyName && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-xs"
                  >
                    {errors.companyName}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              <Label htmlFor="workEmail" className="text-white/90">Work Email</Label>
              <Input
                id="workEmail"
                type="email"
                value={workEmail}
                onChange={(e) => {
                  setWorkEmail(e.target.value)
                  if (errors.workEmail) {
                    setErrors({ ...errors, workEmail: "" })
                  }
                }}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40 focus:ring-white/40"
                placeholder="you@company.com"
                autoComplete="email"
              />
              <AnimatePresence>
                {errors.workEmail && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-xs"
                  >
                    {errors.workEmail}
                  </motion.p>
                )}
                {showDomainHint && !errors.workEmail && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-blue-400 text-xs"
                  >
                    ✓ Work email from {emailDomain}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <Button
              onClick={handleGoogleSignIn}
              disabled={!isFormValid || isLoading}
              className="w-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <img src="/google.svg" alt="Google" className="w-4 h-4" />
                  <span>Continue with Google</span>
                </div>
              )}
            </Button>

            <p className="text-xs text-white/60 text-center">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </motion.div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showMismatchDialog} onOpenChange={setShowMismatchDialog}>
        <AlertDialogContent className="bg-[#00172B]/95 border-white/20 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Email Domain Mismatch</AlertDialogTitle>
            <AlertDialogDescription className="text-white/70">
              The email domain from your Google account doesn't match the work email you entered. Do you want to continue anyway?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => setShowMismatchDialog(false)}
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700"
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
