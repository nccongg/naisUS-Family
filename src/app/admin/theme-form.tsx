"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import type { ActionResult } from "./actions"

export function ThemeForm({ action, theme }: { action: (form: FormData) => Promise<ActionResult>; theme: string }) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const router = useRouter()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage("")
    try {
      const result = await action(new FormData(event.currentTarget))
      setMessage(result.message)
      if (result.ok) router.refresh()
    } catch {
      setMessage("Could not save the website theme.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap items-end gap-3">
      <label className="space-y-2 text-sm font-medium">
        Website appearance
        <select name="theme" defaultValue={theme === "dark" ? "dark" : "light"} className="block h-10 rounded-md border border-input bg-background px-3 text-sm">
          <option value="light">Light mode</option>
          <option value="dark">Dark mode</option>
        </select>
      </label>
      <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save appearance"}</Button>
      {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
    </form>
  )
}
