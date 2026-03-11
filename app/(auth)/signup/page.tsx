"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const signupSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm your password"),
  })
  .refine((vals) => vals.password === vals.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  })

type SignupValues = z.infer<typeof signupSchema>

export default function SignupPage() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) })
  const [formError, setFormError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const onSubmit = async (values: SignupValues) => {
    setFormError(null)
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: values.name, email: values.email, password: values.password }),
    })
    if (!response.ok) {
      if (response.status === 409) {
        setFormError("An account with this email already exists")
        return
      }
      const data = await response.json().catch(() => null)
      setFormError(data?.error?.message ?? "Unable to create account. Please try again.")
      return
    }

    setSuccess(true)
    const loginResult = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/dashboard",
    })
    if (loginResult?.error) {
      router.push("/login")
      return
    }
    router.push(loginResult?.url ?? "/dashboard")
  }

  return (
    <div className="space-y-8 rounded-2xl border border-white/15 bg-white/5 p-8 shadow-2xl backdrop-blur">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="text-sm text-white/70">Set up Saleslift in a couple of minutes.</p>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-white/80" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white/50 focus:outline-none"
            placeholder="Chris Johnson"
            {...register("name")}
          />
          {errors.name && <p className="text-xs text-rose-300">{errors.name.message}</p>}
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-white/80" htmlFor="email">
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white/50 focus:outline-none"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && <p className="text-xs text-rose-300">{errors.email.message}</p>}
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-white/80" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white/50 focus:outline-none"
            placeholder="At least 8 characters"
            {...register("password")}
          />
          {errors.password && <p className="text-xs text-rose-300">{errors.password.message}</p>}
        </div>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-white/80" htmlFor="confirmPassword">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white/50 focus:outline-none"
            placeholder="Repeat your password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && <p className="text-xs text-rose-300">{errors.confirmPassword.message}</p>}
        </div>
        {formError && <p className="text-sm text-rose-300">{formError}</p>}
        {success && <p className="text-sm text-emerald-300">Account created! Signing you in…</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-white/90 py-2.5 text-sm font-semibold text-[#00172B] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="text-center text-sm text-white/70">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-white hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
