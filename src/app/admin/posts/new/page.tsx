import { requireAdmin } from "@/lib/admin-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PostForm } from "../../content-form"

export default async function NewPostPage() {
  await requireAdmin()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Write a post</CardTitle></CardHeader><CardContent><PostForm /></CardContent></Card></div>
}
