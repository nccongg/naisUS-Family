"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    const password = new FormData(event.currentTarget).get("password")
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    const result = await response.json()
    setBusy(false)
    if (!response.ok) {
      setError(result.error || "Could not sign in")
      return
    }
    router.replace("/admin")
    router.refresh()
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">Admin password</label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required autoFocus />
      </div>
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <Button className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
    </form>
  )
}
