import { NextResponse } from "next/server"
import { hash } from "bcryptjs"
import { z } from "zod"

import { prisma } from "@/lib/prisma"

const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)
  const parsed = signupSchema.safeParse(data)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const { email, password, name } = parsed.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: { message: "Email already registered" } }, { status: 409 })
  }

  const hashedPassword = await hash(password, 12)
  await prisma.user.create({ data: { email, name, hashedPassword } })

  return NextResponse.json({ ok: true })
}
