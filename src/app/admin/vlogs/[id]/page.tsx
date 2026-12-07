import { notFound } from "next/navigation"
import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { VlogForm } from "../../content-form"

export default async function EditVlogPage({ params }: { params: { id: string } }) {
  await requireAdmin()
  const vlog = await prisma.vlog.findUnique({ where: { id: Number(params.id) } })
  if (!vlog) notFound()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Edit vlog</CardTitle></CardHeader><CardContent><VlogForm item={vlog} /></CardContent></Card></div>
}
