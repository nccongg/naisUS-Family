import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Lexend } from "next/font/google"
import "./globals.css"
import { SiteShell } from "@/components/site-shell"
import { getSiteProfile, parseSiteSocial } from "@/lib/site-profile"

const inter = Inter({ 
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
})

const lexend = Lexend({ 
  subsets: ["latin", "latin-ext"],
  variable: "--font-lexend",
})

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://naisus.family"),
  title: "NaisUS Family | Team, Tech & Creative Projects",
  description: "NaisUS Family là một nhóm công nghệ sáng tạo. Gặp gỡ thành viên, đọc bài viết và khám phá sản phẩm của team.",
  keywords: ["NaisUS", "Family", "Tech", "Blog", "Vietnamese"],
  openGraph: {
    title: "NaisUS Family | Team, Tech & Creative Projects",
    description: "Gặp gỡ team NaisUS Family, đọc bài viết công nghệ và khám phá sản phẩm chúng tôi xây dựng.",
    url: "/",
    siteName: "NaisUS Family",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/images/banner.jpg", alt: "NaisUS Family" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NaisUS Family | Team, Tech & Creative Projects",
    description: "Gặp gỡ team NaisUS Family và khám phá nội dung, sản phẩm công nghệ của chúng tôi.",
    images: ["/images/banner.jpg"],
  },
  icons: {
    icon: "/images/logo.png",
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
    <html lang="vi" className={`${inter.variable} ${lexend.variable} ${mono.variable} ${siteProfile?.theme === "dark" ? "dark" : "light"}`}>
      <body className="font-sans antialiased">
        <SiteShell social={socialLinks}>{children}</SiteShell>
      </body>
    </html>
  )
}

