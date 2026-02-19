"use client"

import React from "react"
import { Plus_Jakarta_Sans } from "next/font/google"

// Sidebar font (Google Fonts) — must be at module scope
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { IconHome, IconBook2, IconAdjustments, IconFileText, IconSettings, IconFlask, IconCalendar, IconBell, IconBriefcase, IconChartBar, IconPlug, IconTrophy } from "@tabler/icons-react"
import { useAppStore } from "@/store/appStore"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarRail,
  SidebarSeparator,
  SidebarMenuBadge,
  SidebarFooter,
} from "@/components/ui/sidebar"

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>

function ProgressRing({ pct = 0 }: { pct?: number }) {
  const r = 8
  const c = 2 * Math.PI * r
  const clamped = Math.min(100, Math.max(0, pct))
  const offset = c - (clamped / 100) * c
  return (
    <div className="relative w-5 h-5" aria-label={`Progress ${Math.round(clamped)}%`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5 rotate-[-90deg]">
        <circle cx="12" cy="12" r={r} stroke="rgba(255,255,255,0.25)" strokeWidth="3" fill="none" />
        <circle cx="12" cy="12" r={r} stroke="#60a5fa" strokeWidth="3" fill="none" strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
    </div>
  )
}

const NavItem = ({ href, label, active, badge, icon: Icon, strap }: { href: string; label: string; active: boolean; badge?: React.ReactNode; icon?: IconType; strap?: boolean }) => (
  <SidebarMenuItem>
    <SidebarMenuButton
      asChild
      isActive={active}
      className={[
        // Base
        "relative group overflow-hidden font-medium text-[15px] md:text-[16px]",
        "rounded-xl border h-11 transition-all duration-200 backdrop-blur-md",
        // Unique gradient border card
        "sb-card",
        strap ? "sb-strap-try" : "",
        active
          ? "shadow"
          : "hover:-translate-y-0.5 hover:shadow-md"
      ].join(" ")}
    >
      <Link href={href} className="flex items-center gap-2.5 px-3 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0">
        {Icon ? <Icon className="opacity-80 w-4 h-4 md:w-5 md:h-5 shrink-0 group-data-[collapsible=icon]:w-6 group-data-[collapsible=icon]:h-6" /> : null}
        <span className="group-data-[collapsible=icon]:hidden">{label}</span>
      </Link>
    </SidebarMenuButton>
