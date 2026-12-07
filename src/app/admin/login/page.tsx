import Link from "next/link"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LoginForm } from "./login-form"
import { isAdmin } from "@/lib/admin-auth"

export const metadata = { title: "Admin Login - NaisUS Family" }

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin")
  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <Link href="/" className="text-sm text-primary hover:underline">← Back to website</Link>
          <CardTitle className="pt-3 text-2xl">Admin sign in</CardTitle>
          <p className="text-sm text-muted-foreground">Sign in to manage the NaisUS Family site.</p>
        </CardHeader>
        <CardContent><LoginForm /></CardContent>
      </Card>
    </div>
  )
}
