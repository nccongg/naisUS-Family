import { unstable_cache } from "next/cache"
import { prisma } from "@/lib/prisma"

export type SiteSocialLinks = {
  tiktok?: string
  facebook?: string
  instagram?: string
  youtube?: string
}

export const SITE_SOCIAL_NETWORKS = ["tiktok", "facebook", "instagram", "youtube"] as const

export const DEFAULT_SITE_SOCIAL: SiteSocialLinks = {
  tiktok: "https://tiktok.com",
  facebook: "https://www.facebook.com/profile.php?id=61584648595155&notif_id=1764611787317515&notif_t=follower_invite&ref=notif",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
}

export function parseSiteSocial(raw?: string | null): SiteSocialLinks {
  if (raw == null) return { ...DEFAULT_SITE_SOCIAL }
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const result: SiteSocialLinks = {}
    for (const key of SITE_SOCIAL_NETWORKS) {
      const value = parsed[key]
      if (typeof value === "string" && value.trim()) {
        result[key] = value.trim()
      }
    }
    return result
  } catch {
    return { ...DEFAULT_SITE_SOCIAL }
  }
}

const getCachedSiteProfile = unstable_cache(
  async () => {
    try {
      // Keep this query limited to the original profile columns. The optional
      // theme column may not exist yet in databases that have not been pushed.
      return await prisma.siteProfile.findUnique({
        where: { id: 1 },
        select: { id: true, displayName: true, bio: true, avatar: true, social: true, membersManaged: true, updatedAt: true },
      })
    } catch {
      return null
    }
  },
  ["site-profile"],
  { revalidate: 300, tags: ["site-profile"] }
)

export async function getSiteProfile() {
  try {
    return await getCachedSiteProfile()
  } catch {
    return null
  }
}

const getCachedSiteTheme = unstable_cache(
  async () => {
    try {
      const profile = await prisma.siteProfile.findUnique({ where: { id: 1 }, select: { theme: true } })
      return profile?.theme === "dark" ? "dark" : "light"
    } catch {
      // A missing theme column should leave the site on its light default.
      return "light"
    }
  },
  ["site-theme"],
  { revalidate: 300, tags: ["site-theme"] }
)

export async function getSiteTheme() {
  try {
    return await getCachedSiteTheme()
  } catch {
    return "light"
  }
}
