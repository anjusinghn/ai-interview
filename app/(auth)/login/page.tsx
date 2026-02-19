"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { signIn } from "next-auth/react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
})

type LoginValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard"
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })
  const [formError, setFormError] = useState<string | null>(null)

  const onSubmit = async (values: LoginValues) => {
    setFormError(null)
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
      callbackUrl,
    })
    if (result?.error) {
      setFormError("Invalid email or password")
      return
    }
    router.push(result?.url ?? "/dashboard")
  }

  return (
    <div className="space-y-8 rounded-2xl border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-sm text-white/70">Sign in to manage your Saleslift workspace.</p>
      </div>
