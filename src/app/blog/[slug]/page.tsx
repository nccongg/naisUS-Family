import Link from "next/link"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import ReactMarkdown from "react-markdown"
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react"
import { ShareButtons } from "@/components/share-buttons"
import { SpotlightCard } from "@/components/cyber-bento"
import { unstable_cache } from "next/cache"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const post = await getPost(slug)

    if (!post) {
      return {
        title: "Post Not Found",
      }
    }

    return {
      title: `${post.title} - NaisUS Family Blog`,
      description: post.excerpt || post.title,
    }
  } catch {
    return {
      title: "Post Not Found",
    }
  }
}

const getPost = unstable_cache(async (slug: string) => {
  try {
    return await prisma.post.findFirst({ where: { slug, status: "published" } })
  } catch {
    return null
  }
}, ["published-blog-post"], { revalidate: 300, tags: ["blog-posts"] })

const getRelatedPosts = unstable_cache(async (currentSlug: string) => {
  try {
    return await prisma.post.findMany({
      where: {
        slug: { not: currentSlug },
        status: "published",
      },
      take: 3,
      orderBy: { createdAt: "desc" },
    })
  } catch {
    return []
  }
}, ["related-blog-posts"], { revalidate: 300, tags: ["blog-posts"] })

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [post, relatedPosts] = await Promise.all([getPost(slug), getRelatedPosts(slug)])

  if (!post) {
    notFound()
  }

  const publishedDate = new Date(post.createdAt)
  const formattedDate = publishedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  const wordCount = post.content.trim().split(/\s+/).filter(Boolean).length
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <div className="container max-w-4xl py-12">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Blog
      </Link>

      <article className="space-y-8">
        <header className="rounded-3xl border border-white/10 bento-surface p-8 md:p-10">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-primary">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={publishedDate.toISOString()}>{formattedDate}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-background/50 px-3 py-1">
              <Clock className="h-3.5 w-3.5" />
              {readingMinutes} min read
            </span>
          {post.category && <span className="rounded-full border border-white/10 bg-background/50 px-3 py-1">{post.category}</span>}
          <span>By {post.author || "NaisUS Family"}</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {post.excerpt}
            </p>
          )}
        </header>

        {post.thumbnail && <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10"><img src={post.thumbnail} alt={post.title} className="h-full w-full object-cover" /></div>}

        <div className="rounded-3xl border border-white/10 bento-surface p-7 md:p-10">
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>

        <SpotlightCard className="p-6 md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                {"// SHARE"}
              </p>
              <h3 className="font-display text-lg font-bold">Share this post</h3>
            </div>
            <ShareButtons title={post.title} />
          </div>
        </SpotlightCard>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mt-14 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {"// MORE TO READ"}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">Related Posts</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="block h-full">
                <SpotlightCard zoom className="h-full p-5">
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-display font-semibold transition-colors group-hover:text-primary line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      {relatedPost.excerpt && (
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-primary">
                      Read more <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
