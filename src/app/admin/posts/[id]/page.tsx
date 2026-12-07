import { notFound } from "next/navigation"
import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PostForm } from "../../content-form"

export default async function EditPostPage({ params }: { params: { id: string } }) {
  await requireAdmin()
  const post = await prisma.post.findUnique({ where: { id: Number(params.id) } })
  if (!post) notFound()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Edit post</CardTitle></CardHeader><CardContent><PostForm item={post} /></CardContent></Card></div>
}
