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
        title: "React Hooks: Tại sao useEffect chạy 2 lần?",
        description: "Câu hỏi muôn thuở của mọi React developer. Spoiler: Đó là feature, không phải bug!",
      },
      {
        title: "Next.js 14: App Router là gì và tại sao nó làm bạn đau đầu?",
        description: "Hướng dẫn từng bước để hiểu App Router, hoặc ít nhất là giả vờ hiểu.",
      },
      {
        title: "TypeScript: Khi nào thì dùng 'any'?",
        description: "Câu trả lời: Không bao giờ. Nhưng đôi khi bạn vẫn làm thế.",
      },
    ],
  },
  {
    id: "mobile",
    name: "Mobile Development",
    icon: Smartphone,
    posts: [
      {
        title: "Flutter vs React Native: Cuộc chiến không hồi kết",
        description: "So sánh hai framework mobile phổ biến nhất. Kết luận: Cả hai đều tốt, chọn cái nào bạn thích.",
      },
      {
        title: "iOS Development: Tại sao Xcode lại phức tạp đến thế?",
        description: "Một câu chuyện về việc build app iOS và những giọt nước mắt.",
      },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    icon: Brain,
    posts: [
      {
        title: "ChatGPT: Bạn có đang dùng nó để code không?",
        description: "Sự thật về việc developers dùng AI để code. Spoiler: Tất cả chúng ta đều làm thế.",
      },
      {
        title: "Machine Learning: Train model đầu tiên của bạn",
        description: "Hướng dẫn train model phân loại mèo và chó. Tỷ lệ thành công: 50%.",
      },
    ],
  },
  {
    id: "devops",
    name: "DevOps",
    icon: Server,
    posts: [
      {
        title: "Docker: Container là gì và tại sao nó lại quan trọng?",
        description: "Giải thích Docker bằng ngôn ngữ đơn giản nhất có thể. Hoặc ít nhất là cố gắng.",
      },
      {
        title: "CI/CD: Tự động hóa deployment và những lỗi thường gặp",
        description: "Những câu chuyện về CI/CD pipeline và những lần nó làm bạn khóc.",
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
                          Coming soon... hoặc không.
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
