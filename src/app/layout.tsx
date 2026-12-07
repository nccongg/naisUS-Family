import type { Metadata } from "next"
import { Inter, Lexend } from "next/font/google"
import "./globals.css"
import { SiteShell } from "@/components/site-shell"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const lexend = Lexend({ 
  subsets: ["latin"],
  variable: "--font-lexend",
})

export const metadata: Metadata = {
  title: "NaisUS Family - Effort 110%, Chaos 200%",
  description: "Một gia đình tech nhưng gà :)))) We Are NaisUS Family — Effort 110%, Chaos 200%.",
  keywords: ["NaisUS", "Family", "Tech", "Blog", "Vietnamese"],
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lexend.variable}`}>
      <body className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}

