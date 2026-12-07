import Link from "next/link"
import Image from "next/image"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export const metadata = { title: "Vlogs - NaisUS Family", description: "Watch the latest NaisUS Family vlogs." }

export default async function VlogsPage() {
  let vlogs: Awaited<ReturnType<typeof prisma.vlog.findMany>> = []
  try { vlogs = await prisma.vlog.findMany({ where: { status: "published" }, orderBy: { createdAt: "desc" } }) } catch {}
  return <div className="container py-12">
    <div className="mb-12 text-center"><h1 className="mb-4 text-4xl font-bold md:text-5xl">Vlogs</h1><p className="mx-auto max-w-2xl text-xl text-muted-foreground">Watch what the family has been up to.</p></div>
    {vlogs.length ? <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{vlogs.map(vlog => <Link key={vlog.id} href={`/vlogs/${vlog.slug}`}><Card className="h-full overflow-hidden transition hover:shadow-lg">{vlog.thumbnail && <div className="relative h-48"><Image src={vlog.thumbnail} alt="" fill className="object-cover" unoptimized /></div>}<CardHeader><CardTitle>{vlog.title}</CardTitle></CardHeader><CardContent>{vlog.description && <p className="line-clamp-3 text-sm text-muted-foreground">{vlog.description}</p>}<p className="mt-3 text-xs text-muted-foreground">{vlog.createdAt.toLocaleDateString()}</p></CardContent></Card></Link>)}</div> : <p className="py-12 text-center text-muted-foreground">No vlogs published yet.</p>}
  </div>
}
