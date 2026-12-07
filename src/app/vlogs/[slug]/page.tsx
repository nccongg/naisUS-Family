import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { VlogPlayer } from "@/components/vlog-player"

export const dynamic = "force-dynamic"

export default async function VlogPage({ params }: { params: { slug: string } }) {
  let vlog = null
  try { vlog = await prisma.vlog.findFirst({ where: { slug: params.slug, status: "published" } }) } catch {}
  if (!vlog) notFound()
  return <article className="container max-w-4xl py-12"><h1 className="mb-5 text-4xl font-bold md:text-5xl">{vlog.title}</h1><p className="mb-8 text-sm text-muted-foreground">{vlog.createdAt.toLocaleDateString()}</p><VlogPlayer url={vlog.videoUrl} title={vlog.title} />{vlog.description && <p className="mt-8 whitespace-pre-wrap text-lg leading-relaxed text-muted-foreground">{vlog.description}</p>}</article>
}
