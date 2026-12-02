"use client"

import type { ReactNode } from "react"
import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeft,
  PanelLeftClose,
  Search,
  X,
} from "lucide-react"
import { BloudanLogoMark } from "@/components/site/BloudanLogoMark"
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher"
import { NotificationCenter } from "@/components/site/NotificationCenter"
import { ThemeToggle } from "@/components/site/ThemeToggle"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  AdminPortalProvider,
  type AdminDashboardPeriod,
} from "@/components/admin/admin-portal-context"
import {
  ADMIN_PORTAL_NAV,
  findActiveAdminContext,
  isAdminNavItemActive,
} from "@/components/admin/admin-portal-nav"
import { useAuth } from "@/lib/context/AuthContext"
import { usePurchaseNotifications } from "@/lib/hooks/usePurchaseNotifications"
import { useI18n } from "@/lib/i18n/context"

const PERIOD_IDS: AdminDashboardPeriod[] = ["today", "week", "month"]
const SIDEBAR_STORAGE_KEY = "jannat_admin_sidebar_collapsed"

function SuiteSidebarNav({
  onNavigate,
  openGroupId,
  toggleGroup,
  locationHash,
  collapsedRail,
  onExpandRailToGroup,
  searchQuery,
  setSearchQuery,
}: {
  onNavigate?: () => void
  openGroupId: string | null
  toggleGroup: (id: string) => void
  locationHash: string
  collapsedRail: boolean
  onExpandRailToGroup?: (id: string) => void
  searchQuery: string
  setSearchQuery: (value: string) => void
}) {
  const pathname = usePathname()
  const { t } = useI18n()

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isDashboardActive = pathname === "/admin" && !locationHash

  // Groups excluding overview's main dashboard item (pinned cleanly at the top)
  const accordionGroups = useMemo(() => {
    return ADMIN_PORTAL_NAV.map((group) => {
      const baseItems =
        group.id === "overview" ? group.items.filter((i) => i.id !== "dash") : group.items
      if (!normalizedQuery) return { ...group, items: baseItems }
      const groupLabel = t(`admin.nav.groups.${group.id}`, group.label).toLowerCase()
      const filteredItems = baseItems.filter((item) => {
        const itemLabel = t(`admin.nav.items.${item.id}`, item.label).toLowerCase()
        return itemLabel.includes(normalizedQuery) || groupLabel.includes(normalizedQuery)
      })
      return { ...group, items: filteredItems }
    }).filter((g) => g.items.length > 0)
  }, [normalizedQuery, t])

  return (
    <div className="flex flex-col gap-2 px-3 py-3">
      {/* Quick Search (hidden in icon-rail mode) */}
      {!collapsedRail ? (
        <div className="relative mb-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[color:var(--suite-sidebar-muted)]"
            aria-hidden
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("admin.shell.searchModules", "Rechercher un module…")}
            aria-label={t("admin.shell.searchModules", "Rechercher un module")}
            className="h-9 w-full rounded-xl border border-[color:var(--suite-sidebar-border)] bg-[color:var(--suite-sidebar-surface)]/80 pl-8.5 pr-8 text-xs text-[color:var(--suite-sidebar-text)] placeholder:text-[color:var(--suite-sidebar-muted)]/75 outline-none transition focus:border-[color:var(--suite-sidebar-accent)]/60 focus:ring-2 focus:ring-[color:var(--suite-sidebar-accent)]/20"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Effacer la recherche"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-[color:var(--suite-sidebar-muted)] hover:text-[color:var(--suite-sidebar-text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      ) : null}

      {/* Top-level pinned Dashboard link (matching Management Suite hierarchy) */}
      <Link
        href="/admin"
        onClick={() => onNavigate?.()}
        title={collapsedRail ? t("admin.nav.items.dash", "Dashboard") : undefined}
        className={cn(
          "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--suite-sidebar-accent)]/60",
          collapsedRail && "justify-center px-2",
          isDashboardActive
            ? "bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.65)] ring-1 ring-[color:var(--suite-sidebar-active-border)]"
            : "text-[color:var(--suite-sidebar-text)]/90 hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0]",
        )}
      >
        <LayoutDashboard
          className={cn(
            "h-[18px] w-[18px] shrink-0 transition-colors",
            isDashboardActive
              ? "text-[#F8E2B0]"
              : "text-[color:var(--suite-sidebar-accent)]/85 group-hover:text-[color:var(--suite-sidebar-accent)]",
          )}
          strokeWidth={1.75}
        />
        {!collapsedRail ? (
          <span className="truncate">{t("admin.nav.items.dash", "Dashboard")}</span>
        ) : null}
      </Link>

      <div className="my-1 h-px bg-[color:var(--suite-sidebar-border)]" aria-hidden />

      {/* Grouped Accordion Sections */}
      <nav
        className="flex flex-col gap-1"
        aria-label={t("admin.shell.navAriaLabel", "Modules administration")}
      >
        {accordionGroups.map((group) => {
          const GroupIcon = group.icon
          const hasActiveChild = group.items.some((item) =>
            isAdminNavItemActive(pathname, item, locationHash),
          )
          const isOpen = Boolean(normalizedQuery) || openGroupId === group.id

          if (collapsedRail) {
            return (
              <button
                key={group.id}
                type="button"
                title={t(`admin.nav.groups.${group.id}`, group.label)}
                aria-label={t(`admin.nav.groups.${group.id}`, group.label)}
                onClick={() => onExpandRailToGroup?.(group.id)}
                className={cn(
                  "flex h-11 w-full items-center justify-center rounded-xl transition-all duration-200",
                  hasActiveChild
                    ? "bg-[color:var(--suite-sidebar-active)] text-[#F8E2B0] ring-1 ring-[color:var(--suite-sidebar-active-border)]"
                    : "text-[color:var(--suite-sidebar-muted)] hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[color:var(--suite-sidebar-accent)]",
                )}
              >
                <GroupIcon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </button>
            )
          }

          return (
            <div key={group.id} className="rounded-xl">
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={isOpen}
                className={cn(
                  "group flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--suite-sidebar-accent)]/50",
                  hasActiveChild || isOpen
                    ? "bg-[color:var(--suite-sidebar-surface)]/85 text-[#FFF9F0]"
                    : "text-[color:var(--suite-sidebar-text)]/80 hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0]",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <GroupIcon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      hasActiveChild || isOpen
                        ? "text-[color:var(--suite-sidebar-accent)]"
                        : "text-[color:var(--suite-sidebar-accent)]/70 group-hover:text-[color:var(--suite-sidebar-accent)]",
                    )}
                    strokeWidth={1.75}
                  />
                  <span className="truncate">
                    {t(`admin.nav.groups.${group.id}`, group.label)}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[color:var(--suite-sidebar-muted)] transition-transform duration-200",
                    isOpen ? "rotate-0 text-[color:var(--suite-sidebar-accent)]" : "-rotate-90",
                  )}
                />
              </button>

              <div className="accordion-grid" data-open={isOpen ? "true" : "false"}>
                <div>
                  <ul className="mt-1 space-y-0.5 pl-3 pr-1 pb-1.5">
                    {group.items.map((item) => {
                      const Icon = item.icon
                      const active = isAdminNavItemActive(pathname, item, locationHash)
                      return (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            onClick={() => onNavigate?.()}
                            className={cn(
                              "flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] transition-all duration-200",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--suite-sidebar-accent)]/55",
                              active
                                ? "bg-[color:var(--suite-sidebar-active)] font-semibold text-[#FFF9F0] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.7)] ring-1 ring-[color:var(--suite-sidebar-active-border)]"
                                : "text-[color:var(--suite-sidebar-muted)] hover:bg-[color:var(--suite-sidebar-hover)] hover:text-[#FFF9F0]",
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-3.5 w-3.5 shrink-0",
                                active
                                  ? "text-[#F8E2B0]"
                                  : "text-[color:var(--suite-sidebar-muted)]/75",
                              )}
                              strokeWidth={1.75}
                            />
                            <span className="min-w-0 flex-1 truncate leading-snug">
                              {t(`admin.nav.items.${item.id}`, item.label)}
                            </span>
                            {item.badge === "new" ? (
                              <span className="rounded-full bg-[color:var(--suite-sidebar-accent)]/25 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#F8E2B0]">
                                {t("admin.shell.badgeNew", "New")}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}

        {accordionGroups.length === 0 && !collapsedRail ? (
          <p className="px-3 py-4 text-center text-xs text-[color:var(--suite-sidebar-muted)]">
            Aucun module ne correspond à « {searchQuery} ».
          </p>
        ) : null}
      </nav>
    </div>
  )
}

export function AdminPortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const [locationHash, setLocationHash] = useState("")
  const [dashboardPeriod, setDashboardPeriod] = useState<AdminDashboardPeriod>("today")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Active context for breadcrumbs + smart default accordion group
  const activeContext = useMemo(
    () => findActiveAdminContext(pathname, locationHash),
    [pathname, locationHash],
  )

  const [openGroupId, setOpenGroupId] = useState<string | null>(() => {
    const initial = findActiveAdminContext(pathname, "")
    if (initial.group && initial.group.id !== "overview") return initial.group.id
    return "catalog"
  })

  // Restore desktop icon-rail preference from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY)
      if (saved === "1") setSidebarCollapsed(true)
    } catch {
      /* ignore storage errors */
    }
  }, [])

  const toggleSidebarRail = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? "1" : "0")
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const handleExpandRailToGroup = useCallback((groupId: string) => {
    setSidebarCollapsed(false)
    setOpenGroupId(groupId)
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, "0")
    } catch {
      /* ignore */
    }
  }, [])

  const toggleGroup = useCallback((id: string) => {
    setOpenGroupId((prev) => (prev === id ? null : id))
  }, [])

  // Keep active route's accordion group expanded automatically on navigation
  useEffect(() => {
    if (activeContext.group && activeContext.group.id !== "overview") {
      setOpenGroupId(activeContext.group.id)
    }
  }, [activeContext.group])

  // Pousse les digests « achats à prévoir » dans le centre de notifications.
  usePurchaseNotifications()

  const portalValue = useMemo(
    () => ({
      suppressPageChrome: true,
      suppressPageHeaders: true,
      dashboardPeriod,
      setDashboardPeriod,
    }),
    [dashboardPeriod],
  )

  const isDashboard = pathname === "/admin"

  useEffect(() => {
    const syncHash = () => setLocationHash(typeof window !== "undefined" ? window.location.hash : "")
    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [pathname])

  useEffect(() => {
    if (typeof window === "undefined" || !window.location.hash) return
    const id = window.location.hash.slice(1)
    if (!id) return
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }, [pathname, locationHash])

  const activeGroupLabel = activeContext.group
    ? t(`admin.nav.groups.${activeContext.group.id}`, activeContext.group.label)
    : null
  const activeItemLabel = activeContext.item
    ? t(`admin.nav.items.${activeContext.item.id}`, activeContext.item.label)
    : t("admin.nav.items.dash", "Dashboard")

  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    user?.email?.split("@")[0] ||
    "Admin"

  return (
    <AdminPortalProvider value={portalValue}>
      <div className="suite-canvas flex min-h-screen min-h-dvh w-full overflow-x-clip">
        {/* Desktop Full-Height Warm Espresso Management Suite Sidebar */}
        <aside
          aria-label={t("admin.shell.navTitle", "Navigation admin")}
          className={cn(
            "hidden shrink-0 overflow-hidden border-r border-[color:var(--suite-sidebar-border)] bg-[linear-gradient(180deg,var(--suite-sidebar-bg)_0%,var(--suite-sidebar-bg-deep)_100%)] text-[color:var(--suite-sidebar-text)] shadow-[4px_0_28px_-14px_rgba(20,14,10,0.45)] transition-[width] duration-250 ease-out lg:sticky lg:top-0 lg:flex lg:h-dvh lg:max-h-dvh lg:flex-col",
            sidebarCollapsed ? "lg:w-[4.75rem]" : "lg:w-[276px] xl:w-[292px]",
          )}
        >
          {/* Brand Header inside Espresso Sidebar */}
          <div
            className={cn(
              "flex h-16 shrink-0 items-center border-b border-[color:var(--suite-sidebar-border)] px-4",
              sidebarCollapsed ? "justify-center px-2" : "justify-between gap-2.5",
            )}
          >
            <Link
              href="/admin"
              className={cn(
                "flex min-w-0 items-center gap-3 rounded-xl transition hover:opacity-95",
                sidebarCollapsed && "justify-center",
              )}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--suite-sidebar-surface)] ring-1 ring-[color:var(--suite-sidebar-accent)]/35 shadow-inner">
                <BloudanLogoMark className="h-6 w-6 text-[color:var(--suite-sidebar-accent)]" />
              </span>
              {!sidebarCollapsed ? (
                <div className="min-w-0 leading-tight">
                  <p className="truncate font-display text-[15px] font-semibold tracking-tight text-[#FFF9F0]">
                    {t("admin.shell.brandName", "Jannat Bloudan")}
                  </p>
                  <p className="truncate text-[11px] font-medium tracking-[0.06em] text-[color:var(--suite-sidebar-muted)]">
                    {t("admin.shell.portalTitle", "Management Suite")}
                  </p>
                </div>
              ) : null}
            </Link>
          </div>

          <ScrollArea className="min-h-0 flex-1 overflow-hidden">
            <SuiteSidebarNav
              openGroupId={openGroupId}
              toggleGroup={toggleGroup}
              locationHash={locationHash}
              collapsedRail={sidebarCollapsed}
              onExpandRailToGroup={handleExpandRailToGroup}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </ScrollArea>

          {/* Compact Account Footer inside Sidebar */}
          <div className="shrink-0 border-t border-[color:var(--suite-sidebar-border)] p-3">
            <div
              className={cn(
                "flex items-center gap-2.5 rounded-xl bg-[color:var(--suite-sidebar-surface)]/70 p-2",
                sidebarCollapsed && "justify-center p-1.5",
              )}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[color:var(--suite-sidebar-active)] text-xs font-bold uppercase text-[#FFF9F0]">
                {displayName.slice(0, 2)}
              </span>
              {!sidebarCollapsed ? (
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-xs font-semibold text-[#FFF9F0]">{displayName}</p>
                  <p className="truncate text-[10px] uppercase tracking-wider text-[color:var(--suite-sidebar-accent)]">
                    ADMIN
                  </p>
                </div>
              ) : null}
              {!sidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() => void logout()}
                  title={t("admin.shell.logout", "Déconnexion")}
                  aria-label={t("admin.shell.logout", "Déconnexion")}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[color:var(--suite-sidebar-muted)] transition hover:bg-red-500/15 hover:text-red-300"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>
        </aside>

        {/* Right Column: Clean Sticky Topbar + Warm Calm Main Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header
            role="banner"
            className="sticky top-0 z-40 border-b border-[color:var(--suite-border)] bg-[color:var(--suite-surface)]/90 backdrop-blur-md"
          >
            <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
              {/* Left: Mobile Drawer Trigger + Desktop Rail Toggle + Breadcrumbs */}
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-sm"
                      className="shrink-0 rounded-xl border-amber-900/15 lg:hidden"
                      aria-label={t("admin.shell.openMenu", "Ouvrir le menu")}
                    >
                      <Menu className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="w-[min(20.5rem,90vw)] border-r border-[color:var(--suite-sidebar-border)] bg-[linear-gradient(180deg,var(--suite-sidebar-bg)_0%,var(--suite-sidebar-bg-deep)_100%)] p-0 text-[color:var(--suite-sidebar-text)]"
                  >
                    <SheetHeader className="border-b border-[color:var(--suite-sidebar-border)] px-4 py-4 text-left">
                      <SheetTitle className="flex items-center gap-2.5 font-display text-base text-[#FFF9F0]">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color:var(--suite-sidebar-surface)] ring-1 ring-[color:var(--suite-sidebar-accent)]/35">
                          <BloudanLogoMark className="h-5 w-5 text-[color:var(--suite-sidebar-accent)]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate">{t("admin.shell.brandName", "Jannat Bloudan")}</span>
                          <span className="block text-[11px] font-normal text-[color:var(--suite-sidebar-muted)]">
                            {t("admin.shell.portalTitle", "Management Suite")}
                          </span>
                        </span>
                      </SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-[calc(100dvh-5.25rem)]">
                      <SuiteSidebarNav
                        onNavigate={() => setMobileOpen(false)}
                        openGroupId={openGroupId}
                        toggleGroup={toggleGroup}
                        locationHash={locationHash}
                        collapsedRail={false}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                      />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="hidden shrink-0 rounded-xl text-amber-950/70 hover:bg-amber-900/5 hover:text-amber-950 dark:text-amber-100/70 dark:hover:bg-white/5 dark:hover:text-amber-50 lg:inline-flex"
                  onClick={toggleSidebarRail}
                  aria-label={
                    sidebarCollapsed
                      ? t("admin.shell.expandSidebar", "Afficher le menu latéral")
                      : t("admin.shell.collapseSidebar", "Réduire le menu latéral")
                  }
                >
                  {sidebarCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
                </Button>

                {/* Breadcrumbs & Page Title */}
                <div className="min-w-0 flex-1">
                  <nav
                    aria-label="Fil d'Ariane"
                    className="flex items-center gap-1.5 text-[11px] font-medium text-amber-900/55 dark:text-amber-200/55"
                  >
                    <Link
                      href="/admin"
                      className="truncate transition hover:text-amber-950 dark:hover:text-amber-100"
                    >
                      Administration
                    </Link>
                    {activeGroupLabel && activeContext.group?.id !== "overview" ? (
                      <>
                        <ChevronRight className="h-3 w-3 shrink-0 opacity-60" aria-hidden />
                        <span className="hidden truncate sm:inline">{activeGroupLabel}</span>
                      </>
                    ) : null}
                    <ChevronRight className="h-3 w-3 shrink-0 opacity-60" aria-hidden />
                    <span className="truncate font-semibold text-amber-950/85 dark:text-amber-100">
                      {activeItemLabel}
                    </span>
                  </nav>
                  <p className="truncate font-display text-base font-semibold tracking-tight text-amber-950 dark:text-amber-50 sm:text-lg">
                    {activeItemLabel}
                  </p>
                </div>
              </div>

              {/* Right: Period Filter (Dashboard) + Utilities + Logout */}
              <div className="flex shrink-0 items-center gap-2">
                {isDashboard ? (
                  <div className="hidden items-center gap-1 rounded-full border border-amber-900/10 bg-[#FAF6F0] p-1 dark:border-amber-200/10 dark:bg-white/[0.04] md:flex">
                    {PERIOD_IDS.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setDashboardPeriod(id)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium transition-all duration-150",
                          dashboardPeriod === id
                            ? "bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                            : "text-amber-950/70 hover:text-amber-950 dark:text-amber-100/70 dark:hover:text-amber-50",
                        )}
                      >
                        {t(`admin.shell.periods.${id}`, id)}
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="flex items-center gap-1 rounded-full border border-amber-900/10 bg-[#FAF6F0]/90 px-1.5 py-1 dark:border-amber-200/10 dark:bg-white/[0.04]">
                  <LanguageSwitcher />
                  <NotificationCenter />
                  <ThemeToggle />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="shrink-0 gap-1.5 rounded-full border-amber-900/15 bg-transparent text-amber-950 hover:bg-amber-900/5 dark:border-amber-200/20 dark:text-amber-100 dark:hover:bg-white/10"
                  onClick={() => void logout()}
                  aria-label={t("admin.shell.logout", "Déconnexion")}
                >
                  <LogOut className="h-4 w-4" aria-hidden />
                  <span className="hidden xl:inline">{t("admin.shell.logout", "Déconnexion")}</span>
                </Button>
              </div>
            </div>

            {isDashboard ? (
              <div className="flex border-t border-[color:var(--suite-border)] px-4 py-2 md:hidden">
                <div className="flex w-full gap-1 rounded-full bg-[#FAF6F0] p-1 dark:bg-white/[0.04]">
                  {PERIOD_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDashboardPeriod(id)}
                      className={cn(
                        "flex-1 rounded-full py-1.5 text-xs font-medium transition",
                        dashboardPeriod === id
                          ? "bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                          : "text-amber-950/70 dark:text-amber-100/70",
                      )}
                    >
                      {t(`admin.shell.periods.${id}`, id)}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </header>

          <main id="main-content" className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto max-w-7xl animate-fade-up">{children}</div>
          </main>
        </div>
      </div>
    </AdminPortalProvider>
  )
}
