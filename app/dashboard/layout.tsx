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
    {badge ? <SidebarMenuBadge className="bg-transparent border-0 p-0 right-1 top-1">{badge}</SidebarMenuBadge> : null}
  </SidebarMenuItem>
)

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const assistant = useAppStore(s => s.assistant)
  const kbPages = useAppStore(s => s.kb.pages)
  const fullName = useAppStore(s => s.profile.fullName || "Your Profile")
  const [hydrated, setHydrated] = React.useState(false)
  const [docCount, setDocCount] = React.useState(0)
  React.useEffect(() => { setHydrated(true) }, [])
  React.useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const d = localStorage.getItem('sl_docs')
      if (d) setDocCount((JSON.parse(d) || []).length)
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'sl_docs') {
        try { setDocCount((JSON.parse(e.newValue || '[]') || []).length) } catch {}
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const cpDone = [assistant?.bio, assistant?.intent, assistant?.success].filter(v => Boolean(v && String(v).trim())).length
  const cpPct = Math.round((cpDone / 3) * 100)
  const kbPct = kbPages && kbPages.length > 0 ? 100 : 0
  const docsPct = docCount > 0 ? 100 : 0

  const renderProgressBadge = (pct: number) => hydrated ? <ProgressRing pct={pct} /> : null

  // Reset action moved to Settings page; header keeps only icons

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "5rem",
  } as React.CSSProperties

  return (
    <SidebarProvider defaultOpen style={sidebarStyle} className={["ocean-bg", jakarta.className].join(" ") }>
      <Sidebar
        variant="floating"
        collapsible="icon"
        className={["text-sidebar-foreground p-3 md:p-4", jakarta.className].join(" ")}
      >
        <SidebarHeader className="mb-3 md:mb-4">
          <div className="flex items-center gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center">
            <img src="/logo.svg" alt="Saleslift" className="w-6 h-6 shrink-0 group-data-[collapsible=icon]:w-9 group-data-[collapsible=icon]:h-9" />
            <span className="text-white text-[17px] md:text-[18px] font-semibold group-data-[collapsible=icon]:hidden">Saleslift</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu className="px-2 py-2 space-y-2 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:space-y-3">
            <NavItem href="/dashboard" label="Home" active={pathname === "/dashboard"} icon={IconHome} />
            <NavItem href="/dashboard/playground" label="Playground" active={pathname?.startsWith("/dashboard/playground") || false} icon={IconFlask} />
            <NavItem
              href="/dashboard/knowledge"
              label="Knowledge Base"
              active={pathname?.startsWith("/dashboard/knowledge") || false}
              badge={renderProgressBadge(kbPct)}
              icon={IconBook2}
            />
            <NavItem href="/dashboard/control" label="Control Panel" active={pathname?.startsWith("/dashboard/control") || false} icon={IconAdjustments} badge={renderProgressBadge(cpPct)} />
            <NavItem href="/dashboard/documents" label="Documents" active={pathname?.startsWith("/dashboard/documents") || false} icon={IconFileText} badge={renderProgressBadge(docsPct)} />
            <NavItem href="/dashboard/job-postings" label="Job Postings" active={pathname?.startsWith("/dashboard/job-postings") || false} icon={IconBriefcase} />
            <NavItem href="/dashboard/screenings" label="Screenings" active={pathname?.startsWith("/dashboard/screenings") || false} icon={IconCalendar} />
            <NavItem href="/dashboard/rankings" label="Rankings" active={pathname?.startsWith("/dashboard/rankings") || false} icon={IconTrophy} />
            <NavItem href="/dashboard/analytics" label="Analytics" active={pathname?.startsWith("/dashboard/analytics") || false} icon={IconChartBar} />
            <NavItem href="/dashboard/integrations" label="Integrations" active={pathname?.startsWith("/dashboard/integrations") || false} icon={IconPlug} />
            <NavItem href="/dashboard/settings" label="Settings" active={pathname?.startsWith("/dashboard/settings") || false} icon={IconSettings} />
          </SidebarMenu>
        </SidebarContent>
        {/* Profile footer */}
        <SidebarFooter>
          <div className="px-2 pb-2">
            <div
              className="sidebar-profile relative overflow-hidden flex items-center gap-3 rounded-xl border h-12 px-2 bg-white/[0.06] border-white/10 hover:bg-white/[0.12] backdrop-blur-md hover:-translate-y-0.5 hover:shadow-md transition-all group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:h-14"
            >
              <img
                src="/placeholder-user.jpg"
                alt="Profile avatar"
                className="w-8 h-8 rounded-full object-cover group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10"
              />
              <span className="text-sm font-medium truncate group-data-[collapsible=icon]:hidden">
                {fullName}
              </span>
            </div>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className={jakarta.className}>
        <div className="ocean-bg min-h-screen">
          {/* Floating Top Bar (non-sticky) */}
          <div className="px-4 mt-4 mb-4">
            <div className="max-w-6xl mx-auto">
              <div className="rounded-2xl border border-white/15 bg-[#00172B]/80 backdrop-blur-xl shadow-xl px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SidebarTrigger className="text-white/80" />
                  <span className="text-white/90 text-sm">Dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href="/dashboard/settings"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/20 bg-white/10 text-white/80 hover:text-white hover:bg-white/15"
                    title="Settings"
                  >
                    <IconSettings className="w-4 h-4" />
                  </Link>
                  <button
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/20 bg-white/10 text-white/80 hover:text-white hover:bg-white/15"
                    title="Notifications"
                    aria-label="Notifications"
                  >
                    <IconBell className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto p-4">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
