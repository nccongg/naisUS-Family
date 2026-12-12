"use client"

import { useEffect, useState } from "react"
import { AlertCircle, CheckCircle2, X } from "lucide-react"

type AdminToastProps = {
  ok: boolean
  message: string
  onClose: () => void
  autoHideMs?: number
}

export function AdminToast({ ok, message, onClose, autoHideMs = 4000 }: AdminToastProps) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, autoHideMs)
    return () => window.clearTimeout(timer)
  }, [autoHideMs, message, ok, onClose])

  return (
    <div
      role={ok ? "status" : "alert"}
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border px-4 py-3 text-sm shadow-lg backdrop-blur ${
        ok
          ? "border-primary/40 bg-card/95 text-foreground"
          : "border-destructive/50 bg-card/95 text-red-400"
      }`}
    >
      {ok ? (
        <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
      ) : (
        <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
      )}
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        className="rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

const SAVED_MESSAGES: Record<string, string> = {
  post: "Blog post saved successfully.",
  vlog: "Vlog saved successfully.",
  member: "Member saved successfully.",
}

export function SavedNotice({ saved }: { saved?: string }) {
  const initialMessage = saved ? SAVED_MESSAGES[saved] || "" : ""
  const [message, setMessage] = useState(initialMessage)

  useEffect(() => {
    if (!saved) return
    const nextMessage = SAVED_MESSAGES[saved]
    if (!nextMessage) return
    setMessage(nextMessage)
    window.history.replaceState(null, "", "/admin")
  }, [saved])

  if (!message) return null

  return <AdminToast ok message={message} onClose={() => setMessage("")} />
}
