import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { VlogPlayer } from "@/components/vlog-player"
import { SpotlightCard } from "@/components/cyber-bento"

export const dynamic = "force-dynamic"

export default async function VlogPage({ params }: { params: { slug: string } }) {
  let vlog = null
  try {
    vlog = await prisma.vlog.findFirst({ where: { slug: params.slug, status: "published" } })
  } catch {}
  if (!vlog) notFound()

  return (
    <article className="container max-w-4xl py-12">
      <Link
        href="/vlogs"
        className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Vlogs
      </Link>

      <div className="space-y-6">
        <div className="rounded-3xl border border-white/10 bento-surface p-7 md:p-9">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            <Calendar className="h-3.5 w-3.5" />
            {vlog.createdAt.toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            {vlog.title}
          </h1>
        </div>

        <SpotlightCard className="p-3 md:p-4">
          <VlogPlayer url={vlog.videoUrl} title={vlog.title} />
        </SpotlightCard>

        {vlog.description && (
          <div className="rounded-3xl border border-white/10 bento-surface p-7 md:p-9">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-primary">
              {"// DESCRIPTION"}
            </p>
            <p className="whitespace-pre-wrap text-base leading-relaxed text-muted-foreground md:text-lg">
              {vlog.description}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}
