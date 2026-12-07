import { notFound } from "next/navigation"
import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MemberForm } from "../../content-form"

export default async function EditMemberPage({ params }: { params: { id: string } }) {
  await requireAdmin()
  const member = await prisma.member.findUnique({ where: { id: Number(params.id) } })
  if (!member) notFound()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Edit member</CardTitle></CardHeader><CardContent><MemberForm item={member} /></CardContent></Card></div>
}
