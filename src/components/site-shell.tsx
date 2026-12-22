"use client"

import { usePathname } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PointerGlow } from "@/components/pointer-glow"
import type { SiteSocialLinks } from "@/lib/site-profile"

export function SiteShell({ children, social }: { children: React.ReactNode; social?: SiteSocialLinks }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  return (
    <div className="relative min-h-screen flex flex-col">
      <PointerGlow />
      {!isAdmin && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-cyber-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]" />
          <div className="absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />
        </div>
      )}
      {!isAdmin && <Header social={social} />}
      <main className="flex-1">{children}</main>
      {!isAdmin && <Footer social={social} />}
    </div>
  )
}
