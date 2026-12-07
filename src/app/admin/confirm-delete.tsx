"use client"

import { Button } from "@/components/ui/button"

export function ConfirmDelete({ action, id, label }: {
  action: (formData: FormData) => void | Promise<void>
  id: number
  label: string
}) {
  return <form action={action} onSubmit={(event) => {
    if (!window.confirm(`Delete “${label}”? This cannot be undone.`)) event.preventDefault()
  }}>
    <input type="hidden" name="id" value={id} />
    <Button type="submit" variant="destructive" size="sm">Delete</Button>
  </form>
}
