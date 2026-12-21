"use client"

import { useState } from "react"
import ReactMarkdown from "react-markdown"
import { Check, Copy, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { savePost, saveVlog, saveMember } from "./actions"
import { SaveableForm } from "./saveable-form"

type ContentItem = { id: number; title?: string; slug?: string; content?: string; excerpt?: string | null; author?: string; category?: string | null; description?: string | null; videoUrl?: string; thumbnail?: string | null; status?: string; name?: string; role?: string; bio?: string; avatar?: string | null; cvUrl?: string | null; social?: string | null; sortOrder?: number }

export function PostForm({ item }: { item?: ContentItem }) {
  const [title, setTitle] = useState(item?.title || "")
  const [content, setContent] = useState(item?.content || "")
  const [preview, setPreview] = useState(false)
  const [sourceNotes, setSourceNotes] = useState("")
  const [generatedResponse, setGeneratedResponse] = useState("")
  const [promptCopied, setPromptCopied] = useState(false)
  const [applyError, setApplyError] = useState("")
  const prompt = `Turn the raw notes below into a clear, well-structured blog post in Markdown.\n\nRequirements:\n- Preserve the original meaning and facts. Do not invent details, statistics, quotes, or links.\n- Improve clarity, fix grammar and spelling, and remove repetition.\n- Use level-two Markdown headings (##) for main sections and level-three headings (###) for subsections when helpful.\n- Use short paragraphs and lists where they improve readability. Preserve important code, commands, and URLs.\n- Create a concise, accurate article title.\n- Return exactly this format, with no code fences or extra commentary:\nTITLE: [article title]\nCONTENT:\n[finished Markdown content]\n\nRAW CONTENT:\n${sourceNotes.trim() || "[Paste the raw article content here]"}`

  function applyGeneratedResponse() {
    const match = generatedResponse.trim().match(/^TITLE:\s*(.+?)\s*\r?\nCONTENT:\s*\r?\n([\s\S]+)$/i)
    if (!match) {
      setApplyError("Use the TITLE: and CONTENT: format from the prompt.")
      return
    }
    setTitle(match[1].trim())
    setContent(match[2].trim())
    setApplyError("")
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setPromptCopied(true)
      window.setTimeout(() => setPromptCopied(false), 2000)
    } catch {
      setPromptCopied(false)
    }
  }

  return (
    <SaveableForm action={savePost} submitLabel="Save post" savedKey="post" className="space-y-5">
      <input type="hidden" name="id" value={item?.id || ""} />
      <label className="block space-y-2 text-sm">Title<Input name="title" value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
      <Field label="URL slug (optional; generated from title if blank)" name="slug" defaultValue={item?.slug} />
      <div className="grid gap-4 sm:grid-cols-2"><Field label="Author" name="author" defaultValue={item?.author || "NaisUS Family"} /><Field label="Category" name="category" defaultValue={item?.category || ""} /></div>
      <Field label="Cover image URL" name="thumbnail" defaultValue={item?.thumbnail || ""} placeholder="https://... or /images/blog/..." />
      <label className="block space-y-2 text-sm">Short excerpt<Textarea name="excerpt" defaultValue={item?.excerpt || ""} rows={2} /></label>
      <section className="space-y-3 rounded-xl border border-primary/20 bg-primary/[0.04] p-4">
        <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /><h3 className="font-medium">Draft Markdown with GPT</h3></div>
        <p className="text-sm text-muted-foreground">Paste your raw notes, copy the prompt into GPT, then paste its response below and fill the title and article content automatically.</p>
        <Textarea value={sourceNotes} onChange={(event) => setSourceNotes(event.target.value)} rows={5} placeholder="Paste raw notes or article content here..." aria-label="Raw content for GPT prompt" />
        <details className="rounded-lg border border-border/70 bg-background/40 p-3">
          <summary className="cursor-pointer text-sm font-medium">Preview prompt to be copied</summary>
          <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground">{prompt}</pre>
        </details>
        <button type="button" onClick={copyPrompt} disabled={!sourceNotes.trim()} className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">
          {promptCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {promptCopied ? "Prompt copied" : "Copy prompt with content"}
        </button>
        <div className="space-y-2 border-t border-border/70 pt-3">
          <label className="block space-y-2 text-sm font-medium">Paste GPT response here<Textarea value={generatedResponse} onChange={(event) => { setGeneratedResponse(event.target.value); setApplyError("") }} rows={5} placeholder={'TITLE: Example article title\nCONTENT:\n## First section\n...'} /></label>
          {applyError && <p role="alert" className="text-sm text-red-400">{applyError}</p>}
          <button type="button" onClick={applyGeneratedResponse} disabled={!generatedResponse.trim()} className="rounded-md border border-border px-3.5 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50">Fill title and content</button>
        </div>
      </section>
      <label className="block space-y-2 text-sm">Article content (Markdown)<Textarea name="content" value={content} onChange={(event) => setContent(event.target.value)} rows={16} required /></label>
      <div><button type="button" onClick={() => setPreview((value) => !value)} className="rounded-md border border-border px-3 py-2 text-sm">{preview ? "Hide preview" : "Preview article"}</button>{preview && <div className="prose prose-invert mt-3 max-w-none rounded-xl border border-border p-5"><ReactMarkdown>{content || "_Start writing to preview your post._"}</ReactMarkdown></div>}</div>
      <label className="block space-y-2 text-sm">Publishing status<select name="status" defaultValue={item?.status || "draft"} className="h-10 w-full rounded-md border border-input bg-background px-3"><option value="draft">Draft</option><option value="published">Published</option></select></label>
    </SaveableForm>
  )
}

export function VlogForm({ item }: { item?: ContentItem }) {
  return (
    <SaveableForm action={saveVlog} submitLabel="Save vlog" savedKey="vlog" className="space-y-5">
      <input type="hidden" name="id" value={item?.id || ""} />
      <Field label="Title" name="title" defaultValue={item?.title} required />
      <Field label="URL slug (optional; generated from title if blank)" name="slug" defaultValue={item?.slug} />
      <Field label="Video URL (YouTube, Vimeo, or other HTTPS URL)" name="videoUrl" defaultValue={item?.videoUrl} required placeholder="https://www.youtube.com/watch?v=..." />
      <Field label="Thumbnail URL (optional)" name="thumbnail" defaultValue={item?.thumbnail || ""} placeholder="https://... or /images/..." />
      <label className="block space-y-2 text-sm">Description<Textarea name="description" defaultValue={item?.description || ""} rows={5} /></label>
      <label className="block space-y-2 text-sm">Publishing status<select name="status" defaultValue={item?.status || "draft"} className="h-10 w-full rounded-md border border-input bg-background px-3"><option value="draft">Draft</option><option value="published">Published</option></select></label>
    </SaveableForm>
  )
}

export function MemberForm({ item }: { item?: ContentItem }) {
  let social: Record<string, string> = {}
  try { social = JSON.parse(item?.social || "{}") } catch {}
  return (
    <SaveableForm action={saveMember} submitLabel="Save member" savedKey="member" className="space-y-5">
      <input type="hidden" name="id" value={item?.id || ""} />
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
    </SaveableForm>
  )
}

function Field({ label, name, defaultValue, required, placeholder, type = "text" }: { label: string; name: string; defaultValue?: string; required?: boolean; placeholder?: string; type?: string }) {
  return <label className="block space-y-2 text-sm">{label}<Input name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} /></label>
}
