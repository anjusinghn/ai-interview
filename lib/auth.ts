import type { NextAuthOptions } from "next-auth"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { compare } from "bcryptjs"
import { z } from "zod"
import { getServerSession } from "next-auth"

import { prisma } from "@/lib/prisma"

const googleClientId = process.env.GOOGLE_CLIENT_ID
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET
const nextAuthSecret = process.env.NEXTAUTH_SECRET

const googleAuthorizationParams = {
  scope:
    "openid email profile https://www.googleapis.com/auth/calendar.readonly https://www.googleapis.com/auth/calendar.events.readonly",
  access_type: "offline",
  prompt: "consent",
  include_granted_scopes: "true",
}

if (!googleClientId || !googleClientSecret) {
  throw new Error("Missing Google OAuth environment variables")
}

if (!nextAuthSecret) {
  throw new Error("Missing NEXTAUTH_SECRET environment variable")
}

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  secret: nextAuthSecret,
  providers: [
    GoogleProvider({
      clientId: googleClientId,
      clientSecret: googleClientSecret,
      authorization: {
        params: googleAuthorizationParams,
      },
    }),
    CredentialsProvider({
