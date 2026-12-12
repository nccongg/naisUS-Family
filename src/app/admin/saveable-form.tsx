"use client"

import { FormEvent, ReactNode, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AdminToast } from "./admin-toast"
import type { ActionResult } from "./actions"

type SaveableFormProps = {
  action: (form: FormData) => Promise<ActionResult>
  submitLabel: string
  savedKey: "post" | "vlog" | "member"
  className?: string
  children: ReactNode
}

export function SaveableForm({ action, submitLabel, savedKey, className, children }: SaveableFormProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [showToast, setShowToast] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError("")
    setShowToast(false)

    try {
      const result = await action(new FormData(event.currentTarget))
      if (!result.ok) {
        setError(result.message)
        setShowToast(true)
        return
      }
      router.push(`/admin?saved=${savedKey}`)
      router.refresh()
    } catch {
      setError("Could not save changes. Please try again.")
      setShowToast(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className={className}>
        {children}
        {error && (
          <p role="alert" className="flex items-center gap-1.5 text-sm text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        )}
        <div className="flex gap-3">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving…" : submitLabel}
          </Button>
          <Button asChild variant="outline">
            <Link href="/admin">Cancel</Link>
          </Button>
        </div>
      </form>

      {showToast && error && (
        <AdminToast ok={false} message={error} onClose={() => setShowToast(false)} />
      )}
    </>
  )
}
