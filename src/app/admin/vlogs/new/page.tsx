import { requireAdmin } from "@/lib/admin-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { VlogForm } from "../../content-form"

export default async function NewVlogPage() {
  await requireAdmin()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Add a vlog</CardTitle></CardHeader><CardContent><VlogForm /></CardContent></Card></div>
}
