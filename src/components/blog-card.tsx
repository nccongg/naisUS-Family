import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Calendar } from "lucide-react"
import { SpotlightCard } from "@/components/cyber-bento"

interface Post {
  id: number
  title: string
  slug: string
  excerpt?: string | null
  createdAt: Date
  thumbnail?: string | null
  tag?: string
  author?: string
  category?: string | null
}

interface BlogCardProps {
  post: Post
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <Link href={`/blog/${post.slug}`} className="block h-full">
      <SpotlightCard zoom className="h-full">
        <div className="flex h-full flex-col">
          {post.thumbnail && (
            <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            </div>
          )}
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 text-primary/80" />
                {formattedDate}
              </span>
              {post.category || post.tag ? (
                <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                  {post.category || post.tag}
                </span>
              ) : (
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  article
                </span>
              )}
            </div>

            <h3 className="font-display text-lg font-bold leading-snug tracking-tight transition-colors group-hover:text-primary line-clamp-2">
              {post.title}
            </h3>

            <p className="mt-2 text-xs text-muted-foreground">By {post.author || "NaisUS Family"}</p>

            {post.excerpt && (
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                {post.excerpt}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-xs text-muted-foreground">
              <span className="truncate">/{post.slug}</span>
              <span className="inline-flex items-center gap-1 text-primary transition-transform group-hover:translate-x-0.5">
                Read <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  )
}
