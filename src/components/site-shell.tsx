"use client"

import { usePathname } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import type { SiteSocialLinks } from "@/lib/site-profile"

export function SiteShell({ children, social }: { children: React.ReactNode; social?: SiteSocialLinks }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  return <>
    {!isAdmin && <Header social={social} />}
    <main className="min-h-screen">{children}</main>
    {!isAdmin && <Footer social={social} />}
  </>
}
