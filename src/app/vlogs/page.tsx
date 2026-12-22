import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Calendar, Play } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { BentoReveal, PageHeroHeader, SpotlightCard } from "@/components/cyber-bento"

export const dynamic = "force-dynamic"

export const metadata = { title: "Vlogs - NaisUS Family", description: "Watch the latest NaisUS Family vlogs." }

export default async function VlogsPage() {
  let vlogs: Awaited<ReturnType<typeof prisma.vlog.findMany>> = []
  try {
    vlogs = await prisma.vlog.findMany({
      where: { status: "published" },
      orderBy: { createdAt: "desc" },
    })
  } catch {}

  return (
    <div className="container py-12">
      <PageHeroHeader
        eyebrow="VIDEO LOGS"
        title="Vlogs"
        description="Watch what the family has been up to — from behind-the-scenes moments to unexpected comedy."
        badge={`${vlogs.length} videos`}
      />

      {vlogs.length ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vlogs.map((vlog, idx) => (
            <BentoReveal key={vlog.id} delay={Math.min(idx * 0.05, 0.25)}>
              <Link href={`/vlogs/${vlog.slug}`} className="block h-full">
                <SpotlightCard zoom className="h-full">
                  <div className="flex h-full flex-col">
                    <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-background/60">
                      {vlog.thumbnail ? (
                        <Image
                          src={vlog.thumbnail}
                          alt={vlog.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          unoptimized
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-cyber-dots">
                          <span className="font-mono text-xs text-muted-foreground">
                            NAISUS.VIDEO
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-background/80 text-primary shadow-lg backdrop-blur transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-primary/80" />
                        {vlog.createdAt.toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <h2 className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-primary line-clamp-2">
                        {vlog.title}
                      </h2>
                      {vlog.description && (
                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                          {vlog.description}
                        </p>
                      )}
                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-xs text-primary">
                        <span>Watch vlog</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </BentoReveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bento-surface py-16 text-center">
          <p className="font-mono text-sm text-muted-foreground">No vlogs published yet.</p>
        </div>
      )}
    </div>
  )
}
