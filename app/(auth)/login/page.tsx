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
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-1">
          <label className="block text-sm font-medium text-white/80" htmlFor="email">
            Email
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
            autoComplete="current-password"
            className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-white/50 focus:outline-none"
            placeholder="••••••••"
            {...register("password")}
          />
          {errors.password && <p className="text-xs text-rose-300">{errors.password.message}</p>}
        </div>
        {formError && <p className="text-sm text-rose-300">{formError}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-white/90 py-2.5 text-sm font-semibold text-[#00172B] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="text-center text-sm text-white/70">
        Need an account?{" "}
        <Link href="/signup" className="font-semibold text-white hover:underline">
          Create one
        </Link>
      </p>
    </div>
  )
}
