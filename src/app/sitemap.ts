import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://naisus.family'

  // Get all blog posts
  let posts: { slug: string; updatedAt: Date }[] = []
  try {
    posts = await prisma.post.findMany({
      where: { status: "published" },
      select: {
        slug: true,
        updatedAt: true,
      },
    })
  } catch (error) {
    console.error('Error fetching posts for sitemap:', error)
  }

  const routes = [
    '',
    '/members',
    '/about',
    '/blog',
    '/tech',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  let vlogs: { slug: string; updatedAt: Date }[] = []
  try { vlogs = await prisma.vlog.findMany({ where: { status: "published" }, select: { slug: true, updatedAt: true } }) } catch {}
  const vlogRoutes = vlogs.map((vlog) => ({ url: `${baseUrl}/vlogs/${vlog.slug}`, lastModified: vlog.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 }))
  return [...routes, ...blogRoutes, { url: `${baseUrl}/vlogs`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 }, ...vlogRoutes]
}

