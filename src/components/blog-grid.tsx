"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { BlogCard } from "@/components/blog-card"
import { BentoReveal } from "@/components/cyber-bento"

type BlogItem = {
  id: number
  title: string
  slug: string
  excerpt: string | null
  createdAt: Date | string
  author?: string
  thumbnail?: string | null
  category?: string | null
}

export function BlogGrid({ posts }: { posts: BlogItem[] }) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        (post.excerpt || "").toLowerCase().includes(q)
    )
  }, [posts, query])

  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bento-surface py-16 text-center">
        <p className="font-mono text-sm text-muted-foreground">
          Chưa có bài viết nào. Đang viết... sớm thôi!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts by title, keyword, or slug..."
            className="h-10 rounded-full border-white/10 bg-card/60 pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Showing {filtered.length} of {posts.length} posts
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bento-surface py-14 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            No matching posts for &quot;{query}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, idx) => (
            <BentoReveal key={post.id} delay={Math.min(idx * 0.04, 0.25)}>
              <BlogCard
                post={{
                  ...post,
                  createdAt: new Date(post.createdAt),
                }}
              />
            </BentoReveal>
          ))}
        </div>
      )}
    </div>
  )
}
