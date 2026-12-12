import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Lexend } from "next/font/google"
import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { getSiteProfile, parseSiteSocial } from "@/lib/site-profile"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const lexend = Lexend({ 
  subsets: ["latin"],
  variable: "--font-lexend",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "NaisUS Family - Effort 110%, Chaos 200%",
  description: "Một gia đình tech nhưng gà :)))) We Are NaisUS Family — Effort 110%, Chaos 200%.",
  keywords: ["NaisUS", "Family", "Tech", "Blog", "Vietnamese"],
  icons: {
    icon: "/favicon.ico",
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const siteProfile = await getSiteProfile()
  const socialLinks = parseSiteSocial(siteProfile?.social)
  return (
    <html lang="en" className={`${inter.variable} ${lexend.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <SiteShell social={socialLinks}>{children}</SiteShell>
      </body>
    </html>
  )
}

