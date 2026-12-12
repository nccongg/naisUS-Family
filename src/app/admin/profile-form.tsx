"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { SiteSocialLinks } from "@/lib/site-profile"
import { AdminToast } from "./admin-toast"
import type { ActionResult } from "./actions"

type ProfileFormProps = {
  action: (form: FormData) => Promise<ActionResult>
  displayName: string
  avatar: string
  bio: string
  social: SiteSocialLinks
}

const SOCIAL_FIELDS = [
  { key: "tiktok", label: "TikTok URL", placeholder: "https://tiktok.com/@naisus" },
  { key: "facebook", label: "Facebook URL", placeholder: "https://facebook.com/naisus" },
  { key: "instagram", label: "Instagram URL", placeholder: "https://instagram.com/naisus" },
  { key: "youtube", label: "YouTube URL", placeholder: "https://youtube.com/@naisus" },
] as const

export function ProfileForm({ action, displayName, avatar, bio, social }: ProfileFormProps) {
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<ActionResult | null>(null)
  const [showToast, setShowToast] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setFeedback(null)
    setShowToast(false)

    try {
      const result = await action(new FormData(event.currentTarget))
      setFeedback(result)
      setShowToast(true)
      if (result.ok) {
        router.refresh()
      }
    } catch {
      setFeedback({ ok: false, message: "Could not save site profile. Please try again." })
      setShowToast(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          Display name
          <Input name="displayName" defaultValue={displayName} required />
        </label>
        <label className="space-y-2 text-sm">
          Avatar URL (optional)
          <Input name="avatar" defaultValue={avatar} placeholder="/images/profile.jpg" />
        </label>
        <label className="space-y-2 text-sm md:col-span-2">
          Public bio
          <Textarea name="bio" defaultValue={bio} rows={3} />
        </label>
        <fieldset className="grid gap-4 rounded-lg border border-border p-4 md:col-span-2 md:grid-cols-2">
          <legend className="px-2 text-sm font-medium">Site social links (optional)</legend>
          {SOCIAL_FIELDS.map(({ key, label, placeholder }) => (
            <label key={key} className="space-y-2 text-sm">
              {label}
              <Input
                name={`social_${key}`}
                type="url"
                defaultValue={social[key] || ""}
                placeholder={placeholder}
              />
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center gap-3 md:col-span-2">
          <Button type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save profile"}
          </Button>
          {feedback && (
            <p
              role={feedback.ok ? "status" : "alert"}
              className={`flex items-center gap-1.5 text-sm ${
                feedback.ok ? "text-primary" : "text-red-400"
              }`}
            >
              {feedback.ok ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </p>
          )}
        </div>
      </form>

      {showToast && feedback && (
        <AdminToast
          ok={feedback.ok}
          message={feedback.message}
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  )
}
