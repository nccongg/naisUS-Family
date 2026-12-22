import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { BlogCard } from "@/components/blog-card"
import { MemberCarousel } from "@/components/member-carousel"
import { BentoReveal, SpotlightCard } from "@/components/cyber-bento"
import {
  ArrowUpRight,
  Cpu,
  Flame,
  Music,
  Play,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react"
import { prisma } from "@/lib/prisma"
import { unstable_cache } from "next/cache"
import { getSiteProfile, parseSiteSocial } from "@/lib/site-profile"

export const dynamic = "force-dynamic"

const getHomeData = unstable_cache(async () => {
  try {
    const [posts, vlogs, siteProfile, dbMembers, postCount, vlogCount] = await Promise.all([
      prisma.post.findMany({
        where: { status: "published" },
        take: 6,
        orderBy: { createdAt: "desc" },
      }),
      prisma.vlog.findMany({
        where: { status: "published" },
        take: 1,
        orderBy: { createdAt: "desc" },
      }),
      getSiteProfile(),
      prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.post.count({ where: { status: "published" } }),
      prisma.vlog.count({ where: { status: "published" } }),
    ])
    return { posts, latestVlog: vlogs[0] || null, siteProfile, dbMembers, postCount, vlogCount }
  } catch {
    return { posts: [], latestVlog: null, siteProfile: null, dbMembers: [], postCount: 0, vlogCount: 0 }
  }
}, ["home-data"], { revalidate: 300, tags: ["home-data", "blog-posts", "vlogs", "members", "site-profile"] })

const fallbackMembers = [
  {
    id: "1",
    name: "C",
    role: "Head of intern - Full Snake Development",
    bio: "Xếp của các loại intern. Chuyên viết code như rắn bò, nhưng code vẫn chạy được... đôi khi.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      facebook: "https://facebook.com",
    },
  },
  {
    id: "2",
    name: "N",
    role: "Intern lắc cắc - Content Engineer",
    bio: "Chuyên tạo content nhưng đôi khi content tạo ra chính mình cũng không hiểu.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
  },
  {
    id: "3",
    name: "H",
    role: "HR-Designer - Thư kí intern",
    bio: "Làm HR, làm Designer, làm Thư kí... tất cả đều ở mức intern nhưng vẫn hoàn thành tốt công việc.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      instagram: "https://instagram.com",
    },
  },
]

export default async function Home() {
  const { posts: featuredPosts, latestVlog, siteProfile, dbMembers, postCount, vlogCount } =
    await getHomeData()
  const siteSocial = parseSiteSocial(siteProfile?.social)
  const homeMembers =
    siteProfile?.membersManaged || dbMembers.length
      ? dbMembers.map((member) => ({
          id: String(member.id),
          name: member.name,
          role: member.role,
          bio: member.bio,
          avatar: member.avatar || undefined,
          cvUrl: member.cvUrl || undefined,
          social: (() => {
            try {
              return JSON.parse(member.social || "{}")
            } catch {
              return {}
            }
          })(),
        }))
      : fallbackMembers

  return (
    <div className="flex flex-col pb-10">
      {/* Hero Split Section */}
      <section className="container pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <BentoReveal className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 font-mono text-xs text-primary">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              NAISUS.LAB
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              We Are{" "}
              <span className="bg-gradient-to-r from-primary via-emerald-300 to-teal-300 bg-clip-text text-transparent text-glow">
                {siteProfile?.displayName || "NaisUS Family"}
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {siteProfile?.bio || "If you give us your money, we will give it back to you, but less."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {siteSocial.tiktok && (
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-primary px-6 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/40"
                >
                  <a href={siteSocial.tiktok} target="_blank" rel="noopener noreferrer">
                    <Music className="mr-2 h-4 w-4" />
                    Watch us on TikTok
                  </a>
                </Button>
              )}
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/15 bg-card/50 px-6 backdrop-blur transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
              >
                <Link href="/members">
                  <Users className="mr-2 h-4 w-4" />
                  Meet the Family
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-full text-muted-foreground hover:text-primary">
                <Link href="/blog">
                  Read Blog
                  <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-xs text-muted-foreground">
              <span className="rounded-lg border border-white/10 bg-card/50 px-2.5 py-1">
                stack: Next.js + Prisma
              </span>
              <span className="rounded-lg border border-white/10 bg-card/50 px-2.5 py-1">
                benchmark: 100 push-ups
              </span>
              <span className="rounded-lg border border-white/10 bg-card/50 px-2.5 py-1">
                mode: only_vibes
              </span>
            </div> */}
          </BentoReveal>

          {/* Right Column - Cyber Terminal Window Banner */}
          <BentoReveal delay={0.1} className="lg:col-span-5">
            <SpotlightCard className="p-2">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  naisus-family — zsh
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  LIVE
                </span>
              </div>

              <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src="/images/banner.jpg"
                  alt="NaisUS Family Banner"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                />
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2">
                <Link
                  href="/blog"
                  className="rounded-xl border border-white/[0.08] bg-background/60 p-3 transition-colors hover:border-primary/40"
                >
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Posts</p>
                  <p className="mt-0.5 font-display text-xl font-bold text-primary">{postCount}</p>
                </Link>
                <Link
                  href="/vlogs"
                  className="rounded-xl border border-white/[0.08] bg-background/60 p-3 transition-colors hover:border-primary/40"
                >
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Vlogs</p>
                  <p className="mt-0.5 font-display text-xl font-bold text-foreground">{vlogCount}</p>
                </Link>
                <Link
                  href="/members"
                  className="rounded-xl border border-white/[0.08] bg-background/60 p-3 transition-colors hover:border-primary/40"
                >
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Members</p>
                  <p className="mt-0.5 font-display text-xl font-bold text-foreground">{homeMembers.length}</p>
                </Link>
              </div>
            </SpotlightCard>
          </BentoReveal>
        </div>
      </section>

      {/* Cyber-Bento Lab Overview */}
      <section className="container py-8">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Manifesto Card */}
          {/* <BentoReveal className="md:col-span-7">
            <SpotlightCard className="h-full p-7 md:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">
                      {"// LAB MANIFESTO"}
                    </span>
                    {siteProfile?.avatar && (
                      <div className="relative h-12 w-12 overflow-hidden rounded-full border border-primary/40">
                        <Image
                          src={siteProfile.avatar}
                          alt={siteProfile.displayName}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-bold md:text-3xl">
                    Gia đình dev hít đất 100 cái, code bằng niềm tin.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    Chào mừng đến với NaisUS Family! Chúng tôi là bố của các bạn, các bạn là con của chúng tôi. Trong mindset của chúng tôi, chúng tôi luôn đặt chúng tôi ở trên tất cả mọi người, tức là chúng tôi dell sợ thằng nào hết. Trên thế giới này được mấy thg dev hít đất được 100 cái, nên chúng tôi là số 1.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </BentoReveal> */}

          {/* Terminal Telemetry Card */}
          {/* <BentoReveal delay={0.05} className="md:col-span-5">
            <SpotlightCard className="h-full p-7 md:p-8">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                    <Terminal className="h-4 w-4" />
                    system.telemetry
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">v2.0.26</span>
                </div>

                <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#111116]/90 p-4 font-mono text-xs">
                  <p className="text-muted-foreground">
                    <span className="text-primary">$</span> whoami
                  </p>
                  <p className="text-foreground">naisus-family (intern-powered)</p>
                  <p className="pt-1 text-muted-foreground">
                    <span className="text-primary">$</span> check-status --vibe
                  </p>
                  <p className="text-primary">✓ 100 push-ups unlocked</p>
                  <p className="text-amber-300">! status: ready to build</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-background/50 p-3">
                    <p className="font-mono text-[11px] text-muted-foreground">PUSH-UPS</p>
                    <p className="font-display text-2xl font-bold text-primary">100+</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-background/50 p-3">
                    <p className="font-mono text-[11px] text-muted-foreground">BUGS FIXED</p>
                    <p className="font-display text-2xl font-bold">Sớm thôi</p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </BentoReveal> */}

          {/* Shortcut 1: Latest Vlog */}
          <BentoReveal delay={0.08} className="md:col-span-4">
            <Link href={latestVlog ? `/vlogs/${latestVlog.slug}` : "/vlogs"} className="block h-full">
              <SpotlightCard zoom className="h-full p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Play className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                      {"// Latest Vlog"}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold line-clamp-1">
                      {latestVlog ? latestVlog.title : "Watch NaisUS Vlogs"}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {latestVlog?.description || "Khoảnh khắc hậu trường, meme và những pha xử lý cồng kềnh."}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          </BentoReveal>

          {/* Shortcut 2: Tech Corner */}
          <BentoReveal delay={0.12} className="md:col-span-4">
            <Link href="/tech" className="block h-full">
              <SpotlightCard zoom className="h-full p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                      <Cpu className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {"// Tech Corner"}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">
                      Web · Mobile · AI · DevOps
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      Những tips về tech mà thg đell nào cũng biết rồi, nhưng đọc vẫn vui.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          </BentoReveal>

          {/* Shortcut 3: Vibe Check */}
          <BentoReveal delay={0.16} className="md:col-span-4">
            <Link href="/contact" className="block h-full">
              <SpotlightCard zoom className="h-full p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary">
                      <Flame className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {"// Recruitment"}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">
                      Không nhận đơn, chỉ nhận vibe
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      Gửi tin nhắn, góp ý hoặc báo bug cho team tại trang Contact.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Link>
          </BentoReveal>
        </div>
      </section>

      {/* Featured project */}
      <section className="container py-12" aria-labelledby="featured-project-title">
        <SpotlightCard className="p-7 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                {"// FEATURED PROJECT"}
              </p>
              <h2 id="featured-project-title" className="font-display text-2xl font-bold md:text-3xl">
                NaisUS Family Website
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                This is the official website of NaisUS Family, we built it to showcase our team, blog posts, and projects. If you are interested in our work, feel free to explore and reach out to us.
              </p>
              {/* <ul className="flex flex-wrap gap-2 pt-1" aria-label="Công nghệ sử dụng">
                {["Next.js", "TypeScript", "Prisma", "Tailwind CSS"].map((technology) => (
                  <li key={technology} className="rounded-lg border border-white/10 bg-background/60 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                    {technology}
                  </li>
                ))}
              </ul> */}
            </div>
            <Button asChild variant="outline" className="w-fit rounded-full">
              <Link href="/contact">Trao đổi với team <ArrowUpRight className="ml-1.5 h-4 w-4" /></Link>
            </Button>
          </div>
        </SpotlightCard>
      </section>
      {/* Featured Blog Posts */}
      {featuredPosts.length > 0 && (
        <section className="container py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                {"// PUBLICATIONS"}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold">Featured Blog Posts</h2>
            </div>
            <Button asChild variant="outline" className="rounded-full border-white/15 bg-card/50 hover:border-primary/40 hover:text-primary">
              <Link href="/blog">
                View All <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.slice(0, 6).map((post, idx) => (
              <BentoReveal key={post.id} delay={idx * 0.05}>
                <BlogCard
                  post={{
                    ...post,
                    excerpt: post.excerpt || undefined,
                  }}
                />
              </BentoReveal>
            ))}
          </div>
        </section>
      )}

      {/* Members Preview */}
      <section className="container py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-primary">
              {"// THE SQUAD"}
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold">Meet the Family</h2>
          </div>
          <Button asChild variant="outline" className="rounded-full border-white/15 bg-card/50 hover:border-primary/40 hover:text-primary">
            <Link href="/members">
              View All <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <SpotlightCard className="p-4 sm:p-8">
          <MemberCarousel members={homeMembers} autoPlayInterval={4000} />
        </SpotlightCard>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <BentoReveal>
          <SpotlightCard className="relative overflow-hidden p-10 text-center md:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
            />
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                OPEN FOR VIBES
              </div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Join The Family
              </h2>
              <p className="text-base text-muted-foreground md:text-lg">
                Chúng tôi không nhận đơn, chỉ nhận vibe. Nếu thấy hợp tần số, nhắn cho tụi mình một câu nhé.
              </p>
              <div className="pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-primary px-8 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/40"
                >
                  <Link href="/contact">
                    Get in Touch
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </SpotlightCard>
        </BentoReveal>
      </section>
    </div>
  )
}
