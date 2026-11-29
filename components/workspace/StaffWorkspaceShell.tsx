"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { LogOut, Menu, PanelLeft, PanelLeftClose } from "lucide-react"
import { useCallback, useEffect, useMemo, useState } from "react"
import { BloudanLogoMark } from "@/components/site/BloudanLogoMark"
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher"
import { NotificationCenter } from "@/components/site/NotificationCenter"
import { ThemeToggle } from "@/components/site/ThemeToggle"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/context/AuthContext"
import { normalizeRole, type AppRole } from "@/lib/auth/roles"
import { workspaceNavForRole } from "@/lib/nav/role-workspace-nav"
import { useI18n } from "@/lib/i18n/context"

const STAFF_SIDEBAR_STORAGE_KEY = "jannat_staff_sidebar_collapsed"

export type StaffWorkspaceShellProps = {
  children: ReactNode
  /** Surcharge du rôle pour la navigation (sinon dérivé de la session) */
  navRole?: AppRole
  title?: string
  subtitle?: string
}

export function StaffWorkspaceShell({ children, navRole, title, subtitle }: StaffWorkspaceShellProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STAFF_SIDEBAR_STORAGE_KEY)
      if (saved === "1") setCollapsed(true)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleCollapsed = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(STAFF_SIDEBAR_STORAGE_KEY, next ? "1" : "0")
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const role = navRole ?? (user ? normalizeRole(user.role) : "CLIENT")
  const items = useMemo(
    () =>
      workspaceNavForRole(role).map((item) => ({
        ...item,
        label: t(item.labelKey),
        hint: item.hintKey ? t(item.hintKey) : undefined,
      })),
    [role, t],
  )

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  const renderNav = (onNavigate?: () => void, isRail = false) => (
    <nav className="flex flex-col gap-1 p-3" aria-label={t("workspace.shell.navLabel")}>
      {items.map((item) => {
        const Icon = item.icon
        const [itemPath, itemQuery = ""] = item.href.split("?")
        const itemTab = new URLSearchParams(itemQuery).get("tab")
        const currentTab = searchParams?.get("tab") ?? null
        const samePath = pathname === itemPath || pathname.startsWith(`${itemPath}/`)
        const active = samePath && (itemTab ? currentTab === itemTab : true)
        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => onNavigate?.()}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--suite-sidebar-accent)]/60",
              active
                ? "bg-[color:var(--suite-sidebar-active)] font-semibold text-[#FFF9F0] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.65)] ring-1 ring-[color:var(--suite-sidebar-active-border)]"
                : "text-[color:var(--suite-sidebar-text)]/80 hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0]",
              isRail && "justify-center px-2",
            )}
            title={isRail ? item.label : undefined}
          >
            <Icon
              className={cn(
                "h-[18px] w-[18px] shrink-0 transition-colors",
                active
                  ? "text-[#F8E2B0]"
                  : "text-[color:var(--suite-sidebar-accent)]/80 group-hover:text-[color:var(--suite-sidebar-accent)]",
              )}
              strokeWidth={1.75}
            />
            {!isRail ? (
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block truncate">{item.label}</span>
                {item.hint ? (
                  <span className="mt-0.5 block truncate text-[10px] font-normal uppercase tracking-wide text-[color:var(--suite-sidebar-muted)]">
                    {item.hint}
                  </span>
                ) : null}
              </span>
            ) : null}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <div className="suite-canvas flex min-h-screen min-h-dvh w-full overflow-x-clip">
      {/* Desktop Warm Espresso Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-[color:var(--suite-sidebar-border)] bg-[linear-gradient(180deg,var(--suite-sidebar-bg)_0%,var(--suite-sidebar-bg-deep)_100%)] text-[color:var(--suite-sidebar-text)] shadow-[4px_0_28px_-14px_rgba(20,14,10,0.45)] transition-[width] duration-250 ease-out md:sticky md:top-0 md:flex md:h-dvh md:flex-col",
          collapsed ? "md:w-[4.75rem]" : "md:w-64 lg:w-[272px]",
        )}
      >
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-[color:var(--suite-sidebar-border)] px-3.5",
            collapsed ? "justify-center px-2" : "justify-between gap-2",
          )}
        >
          <Link
            href="/"
            className={cn("flex min-w-0 items-center gap-2.5", collapsed && "justify-center")}
            aria-label={t("workspace.shell.home")}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color:var(--suite-sidebar-surface)] ring-1 ring-[color:var(--suite-sidebar-accent)]/35">
              <BloudanLogoMark className="h-5 w-5 text-[color:var(--suite-sidebar-accent)]" />
            </span>
            {!collapsed ? (
              <div className="min-w-0 leading-tight">
                <p className="truncate font-display text-sm font-semibold text-[#FFF9F0]">
                  {t("workspace.shell.team")}
                </p>
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-[color:var(--suite-sidebar-accent)]">
                  {role}
                </p>
              </div>
            ) : null}
          </Link>
          {!collapsed ? (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={t("workspace.shell.collapseMenu")}
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[color:var(--suite-sidebar-muted)] transition hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0] md:inline-flex"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <ScrollArea className="flex-1">{renderNav(undefined, collapsed)}</ScrollArea>

        <div className="shrink-0 space-y-1.5 border-t border-[color:var(--suite-sidebar-border)] p-3">
          {collapsed ? (
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={t("workspace.shell.expandMenu")}
              title={t("workspace.shell.expandMenu")}
              className="flex h-10 w-full items-center justify-center rounded-xl text-[color:var(--suite-sidebar-muted)] transition hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0]"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          ) : null}
          {user ? (
            <button
              type="button"
              onClick={() => void logout()}
              title={collapsed ? t("workspace.shell.logout") : undefined}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-300/90 transition hover:bg-red-500/15 hover:text-red-200",
                collapsed && "justify-center px-2",
              )}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed ? <span className="truncate">{t("workspace.shell.logout")}</span> : null}
            </button>
          ) : null}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-[color:var(--suite-border)] bg-[color:var(--suite-surface)]/90 backdrop-blur-md">
          <div className="flex h-14 items-center gap-3 px-3 sm:h-16 sm:px-5">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="shrink-0 rounded-xl border-amber-900/15 md:hidden"
                >
                  <Menu className="h-4 w-4" />
                  <span className="hidden xs:inline">{t("workspace.shell.menu")}</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[min(20rem,90vw)] border-r border-[color:var(--suite-sidebar-border)] bg-[linear-gradient(180deg,var(--suite-sidebar-bg)_0%,var(--suite-sidebar-bg-deep)_100%)] p-0 text-[color:var(--suite-sidebar-text)]"
              >
                <SheetHeader className="border-b border-[color:var(--suite-sidebar-border)] px-4 py-4 text-left">
                  <SheetTitle className="font-display text-base text-[#FFF9F0]">
                    {t("workspace.shell.title")}
                  </SheetTitle>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--suite-sidebar-accent)]">
                    {role}
                  </p>
                </SheetHeader>
                <ScrollArea className="h-[calc(100dvh-5.25rem)]">{renderNav(closeMobile, false)}</ScrollArea>
              </SheetContent>
            </Sheet>

            <div className="min-w-0 flex-1">
              {title ? (
                <div className="flex items-center gap-2">
                  <h1 className="truncate font-display text-base font-semibold tracking-tight text-amber-950 dark:text-amber-50 sm:text-lg">
                    {title}
                  </h1>
                  <span className="hidden rounded-full bg-amber-900/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-900/70 dark:bg-amber-200/10 dark:text-amber-200/80 sm:inline-block">
                    {role}
                  </span>
                </div>
              ) : null}
              {subtitle ? (
                <p className="truncate text-xs text-amber-900/60 dark:text-amber-200/60">{subtitle}</p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-1 rounded-full border border-amber-900/10 bg-[#FAF6F0]/90 px-1.5 py-1 dark:border-amber-200/10 dark:bg-white/[0.04]">
              <NotificationCenter />
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main id="main-content" className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
