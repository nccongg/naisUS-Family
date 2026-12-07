"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function LogoutButton() {
  const router = useRouter()
  return <Button variant="outline" onClick={async () => { await fetch("/api/admin/login", { method: "DELETE" }); router.replace("/admin/login"); router.refresh() }}>Sign out</Button>
}
