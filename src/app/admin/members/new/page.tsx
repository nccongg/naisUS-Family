import { requireAdmin } from "@/lib/admin-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MemberForm } from "../../content-form"

export default async function NewMemberPage() {
  await requireAdmin()
  return <div className="container max-w-3xl py-10"><Card><CardHeader><CardTitle>Add a member</CardTitle></CardHeader><CardContent><MemberForm /></CardContent></Card></div>
}
