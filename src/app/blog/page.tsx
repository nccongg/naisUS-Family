import { prisma } from "@/lib/prisma"
import { PageHeroHeader } from "@/components/cyber-bento"
import { BlogGrid } from "@/components/blog-grid"
import { unstable_cache } from "next/cache"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Blog - NaisUS Family",
  description: "Read our latest blog posts about tech, life, and everything in between",
}

const getPosts = unstable_cache(async () => {
  try {
    return await prisma.post.findMany({
      where: { status: "published" },
      orderBy: { createdAt: "desc" },
    })
  } catch {
    return []
  }
}, ["published-blog-posts"], { revalidate: 300, tags: ["blog-posts"] })

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="container py-12">
      <PageHeroHeader
        eyebrow="FIELD NOTES"
        title="Blog"
        description="Notes on technology, life, and occasionally things that have nothing to do with either."
        badge={`${posts.length} published`}
      />
      <BlogGrid posts={posts} />
    </div>
  )
}
