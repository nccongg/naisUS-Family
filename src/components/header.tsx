"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  Facebook,
  Instagram,
  Youtube,
  Menu,
  X,
  Music,
  ArrowUpRight,
  Home,
  Users,
  BookOpen,
  Video,
  Cpu,
  Mail,
  Command,
  Search,
  type LucideIcon,
} from "lucide-react"
import { DEFAULT_SITE_SOCIAL, type SiteSocialLinks } from "@/lib/site-profile"

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home, hint: "Main lab & overview" },
  { href: "/about", label: "About", icon: Users, hint: "Who we are" },
  { href: "/members", label: "Members", icon: Users, hint: "Meet the squad" },
  { href: "/blog", label: "Blog", icon: BookOpen, hint: "Articles and updates" },
  { href: "/vlogs", label: "Vlogs", icon: Video, hint: "Video logs" },
  { href: "/tech", label: "Tech", icon: Cpu, hint: "Domains & tips" },
  { href: "/contact", label: "Contact", icon: Mail, hint: "Get in touch" },
] as const

const SOCIAL_NETWORKS = [
  { key: "tiktok", icon: Music, label: "TikTok", tooltip: "Follow us on TikTok." },
  { key: "facebook", icon: Facebook, label: "Facebook", tooltip: "Follow us on Facebook." },
  { key: "instagram", icon: Instagram, label: "Instagram", tooltip: "Follow us on Instagram." },
  { key: "youtube", icon: Youtube, label: "YouTube", tooltip: "Watch our videos on YouTube." },
] as const

const WAVE_SPRING = { stiffness: 360, damping: 22, mass: 0.28 }

function WaveNavTab({
  href,
  label,
  icon: Icon,
  active,
  hovered,
  mouseX,
  onHover,
}: {
  href: string
  label: string
  icon: LucideIcon
  active: boolean
  hovered: boolean
  mouseX: MotionValue<number>
  onHover: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  const distance = useTransform(mouseX, (val) => {
    if (!Number.isFinite(val) || !ref.current) return 9999
    const bounds = ref.current.getBoundingClientRect()
    return val - bounds.left - bounds.width / 2
  })

  const scale = useSpring(useTransform(distance, [-170, 0, 170], [1, 1.18, 1]), WAVE_SPRING)
  const y = useSpring(useTransform(distance, [-170, 0, 170], [0, -3, 0]), WAVE_SPRING)
  const marginX = useSpring(useTransform(distance, [-170, 0, 170], [0, 6, 0]), WAVE_SPRING)

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, marginLeft: marginX, marginRight: marginX }}
      className="origin-bottom"
    >
      <Link
        href={href}
        onMouseEnter={onHover}
        className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
          active
            ? "text-primary"
            : hovered
            ? "text-foreground"
            : "text-muted-foreground"
        }`}
      >
        {hovered && !active && (
          <motion.span
            layoutId="header-hover-tab"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-full bg-white/[0.07]"
          />
        )}
        {active && (
          <motion.span
            layoutId="header-active-tab"
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-full border border-primary/35 bg-primary/15 shadow-[0_0_18px_rgba(14,226,124,0.2)]"
          />
        )}
        <Icon className="relative z-10 hidden h-3.5 w-3.5 lg:block" />
        <span className="relative z-10 whitespace-nowrap">{label}</span>
      </Link>
    </motion.div>
  )
}

function WaveSocialIcon({
  href,
  label,
  tooltip,
  icon: Icon,
  mouseX,
  showTooltip,
  onEnter,
  onLeave,
}: {
  href: string
  label: string
  tooltip: string
  icon: LucideIcon
  mouseX: MotionValue<number>
  showTooltip: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  const distance = useTransform(mouseX, (val) => {
    if (!Number.isFinite(val) || !ref.current) return 9999
    const bounds = ref.current.getBoundingClientRect()
    return val - bounds.left - bounds.width / 2
  })

  const scale = useSpring(useTransform(distance, [-85, 0, 85], [1, 1.26, 1]), WAVE_SPRING)
  const y = useSpring(useTransform(distance, [-85, 0, 85], [0, -3, 0]), WAVE_SPRING)
  const marginX = useSpring(useTransform(distance, [-85, 0, 85], [0, 3, 0]), WAVE_SPRING)

  return (
    <motion.div
      ref={ref}
      style={{ scale, y, marginLeft: marginX, marginRight: marginX }}
      className="relative origin-bottom"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/15 hover:text-primary"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <Icon className="h-3.5 w-3.5" />
      </a>
      {showTooltip && (
        <div className="absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-popover px-3 py-1.5 font-mono text-xs shadow-xl">
          {tooltip}
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-l border-t border-white/10 bg-popover" />
        </div>
      )}
    </motion.div>
  )
}

export function Header({ social = DEFAULT_SITE_SOCIAL }: { social?: SiteSocialLinks }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null)
  const [hoveredTab, setHoveredTab] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteQuery, setPaletteQuery] = useState("")
  const pathname = usePathname()
  const router = useRouter()

  const navMouseX = useMotionValue(Infinity)
  const socialMouseX = useMotionValue(Infinity)

  const socialLinks = useMemo(
    () =>
      SOCIAL_NETWORKS.flatMap((network) => {
        const href = social[network.key]
        return href ? [{ ...network, href }] : []
      }),
    [social]
  )

  useEffect(() => {
    function updateScroll() {
      const top = window.scrollY
      setScrolled(top > 16)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (top / docHeight) * 100)) : 0)
    }
    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    return () => window.removeEventListener("scroll", updateScroll)
  }, [pathname])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      } else if (e.key === "Escape") {
        setPaletteOpen(false)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname?.startsWith(href)
  }

  const filteredRoutes = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase()
    if (!q) return NAV_ITEMS
    return NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.href.toLowerCase().includes(q)
    )
  }, [paletteQuery])

  function navigateFromPalette(href: string) {
    setPaletteOpen(false)
    setPaletteQuery("")
    router.push(href)
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
        }`}
      >
        <div
          className={`relative mx-auto overflow-visible transition-all duration-300 ${
            scrolled
              ? "max-w-7xl rounded-2xl border border-white/15 bg-background/80 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
              : "w-full border-b border-white/[0.08] bg-background/70 backdrop-blur-xl"
          }`}
        >
          {/* Top hairline emerald highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />

          <div
            className={`container flex items-center justify-between gap-3 transition-all duration-300 ${
              scrolled ? "h-14 px-4 sm:px-6" : "h-16"
            }`}
          >
            {/* Logo + Lab Badge */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="flex items-center space-x-2 transition-transform duration-200 hover:scale-105"
              >
                <Image
                  src="/images/logo.png"
                  alt="NaisUS Family Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto sm:h-9"
                  priority
                />
              </Link>
              <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                LAB // 110%
              </span>
            </div>

            {/* Desktop Wave Dock Navigation */}
            <nav
              aria-label="Primary navigation"
              onMouseMove={(e) => navMouseX.set(e.clientX)}
              onMouseLeave={() => {
                navMouseX.set(Infinity)
                setHoveredTab(null)
              }}
              className="hidden md:flex items-center gap-0.5 rounded-full border border-white/10 bg-[#141419]/80 px-1.5 py-1 shadow-inner"
            >
              {NAV_ITEMS.map((item) => (
                <WaveNavTab
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  active={isActive(item.href)}
                  hovered={hoveredTab === item.href}
                  mouseX={navMouseX}
                  onHover={() => setHoveredTab(item.href)}
                />
              ))}
            </nav>

            {/* Right Actions: Quick Jump (Ctrl+K) + Social Wave Dock + CTA */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open quick navigation"
                className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/10 bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-all duration-200 hover:scale-105 hover:border-primary/40 hover:text-foreground active:scale-95"
              >
                <Search className="h-3.5 w-3.5 text-primary/80" />
                <span>Jump</span>
                <kbd className="inline-flex items-center gap-0.5 rounded border border-white/15 bg-background/70 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </button>

              {socialLinks.length > 0 && (
                <div
                  onMouseMove={(e) => socialMouseX.set(e.clientX)}
                  onMouseLeave={() => socialMouseX.set(Infinity)}
                  className="flex items-center gap-0.5 rounded-full border border-white/10 bg-card/50 px-1.5 py-1"
                >
                  {socialLinks.map((item) => (
                    <WaveSocialIcon
                      key={item.key}
                      href={item.href}
                      label={item.label}
                      tooltip={item.tooltip}
                      icon={item.icon}
                      mouseX={socialMouseX}
                      showTooltip={hoveredIcon === item.key}
                      onEnter={() => setHoveredIcon(item.key)}
                      onLeave={() => setHoveredIcon(null)}
                    />
                  ))}
                </div>
              )}

              <Button
                asChild
                size="sm"
                className="rounded-full bg-primary px-4 font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-200 hover:scale-105 hover:bg-primary/90 hover:shadow-primary/40 active:scale-95"
              >
                <Link href="/contact">
                  Join the Family
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open quick navigation"
                className="rounded-lg border border-white/10 bg-card/60 p-2 text-muted-foreground hover:text-primary"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="rounded-lg border border-white/10 bg-card/60 p-2 text-foreground"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden rounded-b-2xl bg-transparent"
          >
            <div
              className="h-full bg-gradient-to-r from-primary/60 via-primary to-emerald-300 transition-[width] duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Mobile Animated Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-white/[0.08] md:hidden"
              >
                <nav className="container space-y-1.5 py-4">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href)
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "border border-primary/30 bg-primary/15 text-primary"
                            : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </span>
                        <span className="font-mono text-[11px] opacity-60">{item.href}</span>
                      </Link>
                    )
                  })}
                  {socialLinks.length > 0 && (
                    <div className="flex items-center gap-2 pt-3">
                      {socialLinks.map((item) => {
                        const Icon = item.icon
                        return (
                          <a
                            key={item.key}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.label}
                            className="rounded-full border border-white/10 bg-card/60 p-2 text-muted-foreground hover:text-primary"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        )
                      })}
                    </div>
                  )}
                  <Button asChild className="mt-3 w-full rounded-full">
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                      Join the Family
                    </Link>
                  </Button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Quick Jump Command Palette (Ctrl+K / Cmd+K) */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setPaletteOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#18181f]/95 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-primary" />
                <input
                  autoFocus
                  value={paletteQuery}
                  onChange={(e) => setPaletteQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && filteredRoutes[0]) {
                      navigateFromPalette(filteredRoutes[0].href)
                    }
                  }}
                  placeholder="Jump to page (Home, Members, Blog, Vlogs, Tech, Contact)..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground hover:text-foreground"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {"// Pages"}
                </p>
                {filteredRoutes.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigateFromPalette(item.href)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? "bg-primary/15 text-primary"
                          : "text-foreground hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-primary/80" />
                        <span>
                          <span className="font-medium">{item.label}</span>
                          <span className="ml-2 text-xs text-muted-foreground">{item.hint}</span>
                        </span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{item.href}</span>
                    </button>
                  )
                })}
                {filteredRoutes.length === 0 && (
                  <p className="px-3 py-6 text-center font-mono text-xs text-muted-foreground">
                    No matching routes.
                  </p>
                )}

                {socialLinks.length > 0 && (
                  <>
                    <p className="mt-2 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {"// Social"}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 px-1 pb-1">
                      {socialLinks.map((item) => {
                        const Icon = item.icon
                        return (
                          <a
                            key={item.key}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setPaletteOpen(false)}
                            className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                          >
                            <span className="flex items-center gap-2">
                              <Icon className="h-3.5 w-3.5" />
                              {item.label}
                            </span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )
                      })}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
