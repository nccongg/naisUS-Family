"use client"

import { useState } from "react"
import { Code, Smartphone, Brain, Server } from "lucide-react"
import { BentoReveal, SpotlightCard } from "@/components/cyber-bento"

const techCategories = [
  {
    id: "web",
    name: "Web Development",
    icon: Code,
    posts: [
      {
        title: "React Hooks: Why Does useEffect Run Twice?",
        description: "Understand why React Strict Mode may run effects more than once during development.",
      },
      {
        title: "Next.js 14: What Is the App Router, and Why Is It Confusing?",
        description: "An introduction to the Next.js App Router and its key features.",
      },
      {
        title: "TypeScript: When Should You Use 'any'?",
        description: "The answer: never. But sometimes we all do it anyway.",
      },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Development",
    icon: Smartphone,
    posts: [
      {
        title: "Flutter vs React Native: The Never-Ending Debate",
        description: "A comparison of two popular mobile frameworks. Both are good; choose the one you like.",
      },
      {
        title: "iOS Development: Why Is Xcode So Complicated?",
        description: "A story about building an iOS app and shedding a few tears along the way.",
      },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    icon: Brain,
    posts: [
      {
        title: "ChatGPT: Are You Using It to Code?",
        description: "The truth about developers using AI to code. Spoiler: we all do it.",
      },
      {
        title: "Machine Learning: Train Your First Model",
        description: "Train a model to tell cats from dogs. Expected accuracy: 50%.",
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    icon: Server,
    posts: [
      {
        title: "Docker: What Are Containers, and Why Do They Matter?",
        description: "Docker explained in the simplest terms possible. We will at least try.",
      },
      {
        title: "CI/CD: Deployment Automation and Common Pitfalls",
        description: "Learn how CI/CD pipelines help teams validate and deliver software.",
      },
    ],
  },
] as const

export function TechExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const visibleCategories =
    activeCategory === "all"
      ? techCategories
      : techCategories.filter((cat) => cat.id === activeCategory)

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
            activeCategory === "all"
              ? "border-primary/50 bg-primary/15 text-primary"
              : "border-white/10 bg-card/60 text-muted-foreground hover:text-foreground"
          }`}
        >
          All Domains
        </button>
        {techCategories.map((category) => {
          const Icon = category.icon
          const active = activeCategory === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                active
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-white/10 bg-card/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {category.name}
            </button>
          )
        })}
      </div>

      {/* Category Sections */}
      <div className="space-y-12">
        {visibleCategories.map((category) => {
          const Icon = category.icon
          return (
            <section key={category.id} className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold">{category.name}</h2>
                  </div>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {category.posts.length} topics
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.posts.map((post, index) => (
                  <BentoReveal key={post.title} delay={index * 0.05}>
                    <SpotlightCard zoom className="h-full p-6">
                      <div className="flex h-full flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <span className="inline-block rounded-full border border-white/10 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-primary">
                            #{category.id}
                          </span>
                          <h3 className="font-display text-lg font-bold leading-snug">
                            {post.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {post.description}
                          </p>
                        </div>
                        <p className="border-t border-white/[0.08] pt-3 font-mono text-xs italic text-muted-foreground">
                          More information coming soon.
                        </p>
                      </div>
                    </SpotlightCard>
                  </BentoReveal>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
