import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { savePost, saveVlog, saveMember } from "./actions"

type ContentItem = { id: number; title?: string; slug?: string; content?: string; excerpt?: string | null; description?: string | null; videoUrl?: string; thumbnail?: string | null; status?: string; name?: string; role?: string; bio?: string; avatar?: string | null; social?: string | null; sortOrder?: number }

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
  return <form action={saveMember} className="space-y-5"><input type="hidden" name="id" value={item?.id || ""} />
    <Field label="Name" name="name" defaultValue={item?.name} required />
    <Field label="Role" name="role" defaultValue={item?.role} required />
    <label className="block space-y-2 text-sm">Bio<Textarea name="bio" defaultValue={item?.bio || ""} rows={5} required /></label>
    <Field label="Avatar URL" name="avatar" defaultValue={item?.avatar || ""} placeholder="/images/members/name.jpg" />
    <label className="block space-y-2 text-sm">Social links (JSON)<Textarea name="social" defaultValue={item?.social || "{}"} rows={3} /><span className="text-muted-foreground">Example: {'{"youtube":"https://youtube.com/@name"}'}</span></label>
    <Field label="Display order" name="sortOrder" type="number" defaultValue={String(item?.sortOrder ?? 0)} />
    <div className="flex gap-3"><Button>Save member</Button><Button asChild variant="outline"><Link href="/admin">Cancel</Link></Button></div>
  </form>
}

function Field({ label, name, defaultValue, required, placeholder, type = "text" }: { label: string; name: string; defaultValue?: string; required?: boolean; placeholder?: string; type?: string }) {
  return <label className="block space-y-2 text-sm">{label}<Input name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} /></label>
}
