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
      return await prisma.siteProfile.findUnique({ where: { id: 1 } })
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
