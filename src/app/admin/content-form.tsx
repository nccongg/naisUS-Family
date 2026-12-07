import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { savePost, saveVlog, saveMember } from "./actions"

type ContentItem = { id: number; title?: string; slug?: string; content?: string; excerpt?: string | null; description?: string | null; videoUrl?: string; thumbnail?: string | null; status?: string; name?: string; role?: string; bio?: string; avatar?: string | null; cvUrl?: string | null; social?: string | null; sortOrder?: number }

export function PostForm({ item }: { item?: ContentItem }) {
  return <form action={savePost} className="space-y-5"><input type="hidden" name="id" value={item?.id || ""} />
    <Field label="Title" name="title" defaultValue={item?.title} required />
    <Field label="URL slug (optional; generated from title if blank)" name="slug" defaultValue={item?.slug} />
    <label className="block space-y-2 text-sm">Short excerpt<Textarea name="excerpt" defaultValue={item?.excerpt || ""} rows={2} /></label>
    <label className="block space-y-2 text-sm">Article content (Markdown)<Textarea name="content" defaultValue={item?.content || ""} rows={16} required /></label>
    <label className="block space-y-2 text-sm">Publishing status<select name="status" defaultValue={item?.status || "draft"} className="h-10 w-full rounded-md border border-input bg-background px-3"><option value="draft">Draft</option><option value="published">Published</option></select></label>
    <div className="flex gap-3"><Button>Save post</Button><Button asChild variant="outline"><Link href="/admin">Cancel</Link></Button></div>
  </form>
}

export function VlogForm({ item }: { item?: ContentItem }) {
  return <form action={saveVlog} className="space-y-5"><input type="hidden" name="id" value={item?.id || ""} />
    <Field label="Title" name="title" defaultValue={item?.title} required />
    <Field label="URL slug (optional; generated from title if blank)" name="slug" defaultValue={item?.slug} />
    <Field label="Video URL (YouTube, Vimeo, or other HTTPS URL)" name="videoUrl" defaultValue={item?.videoUrl} required placeholder="https://www.youtube.com/watch?v=..." />
    <Field label="Thumbnail URL (optional)" name="thumbnail" defaultValue={item?.thumbnail || ""} placeholder="https://... or /images/..." />
    <label className="block space-y-2 text-sm">Description<Textarea name="description" defaultValue={item?.description || ""} rows={5} /></label>
    <label className="block space-y-2 text-sm">Publishing status<select name="status" defaultValue={item?.status || "draft"} className="h-10 w-full rounded-md border border-input bg-background px-3"><option value="draft">Draft</option><option value="published">Published</option></select></label>
    <div className="flex gap-3"><Button>Save vlog</Button><Button asChild variant="outline"><Link href="/admin">Cancel</Link></Button></div>
  </form>
}

export function MemberForm({ item }: { item?: ContentItem }) {
  let social: Record<string, string> = {}
  try { social = JSON.parse(item?.social || "{}") } catch {}
  return <form action={saveMember} className="space-y-5"><input type="hidden" name="id" value={item?.id || ""} />
    <Field label="Name" name="name" defaultValue={item?.name} required />
    <Field label="Role" name="role" defaultValue={item?.role} required />
    <label className="block space-y-2 text-sm">Bio<Textarea name="bio" defaultValue={item?.bio || ""} rows={5} required /></label>
    <Field label="Avatar URL" name="avatar" defaultValue={item?.avatar || ""} placeholder="/images/members/name.jpg" />
    <Field label="CV link (optional)" name="cvUrl" defaultValue={item?.cvUrl || ""} placeholder="https://... or /files/name-cv.pdf" />
    <fieldset className="grid gap-4 rounded-lg border border-border p-4 md:grid-cols-2"><legend className="px-2 text-sm font-medium">Social links (optional)</legend>
      <Field label="TikTok URL" name="social_tiktok" type="url" defaultValue={social.tiktok || ""} placeholder="https://tiktok.com/@name" />
      <Field label="Facebook URL" name="social_facebook" type="url" defaultValue={social.facebook || ""} placeholder="https://facebook.com/name" />
      <Field label="Instagram URL" name="social_instagram" type="url" defaultValue={social.instagram || ""} placeholder="https://instagram.com/name" />
      <Field label="YouTube URL" name="social_youtube" type="url" defaultValue={social.youtube || ""} placeholder="https://youtube.com/@name" />
    </fieldset>
    <Field label="Display order" name="sortOrder" type="number" defaultValue={String(item?.sortOrder ?? 0)} />
    <div className="flex gap-3"><Button>Save member</Button><Button asChild variant="outline"><Link href="/admin">Cancel</Link></Button></div>
  </form>
}

function Field({ label, name, defaultValue, required, placeholder, type = "text" }: { label: string; name: string; defaultValue?: string; required?: boolean; placeholder?: string; type?: string }) {
  return <label className="block space-y-2 text-sm">{label}<Input name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} /></label>
}
