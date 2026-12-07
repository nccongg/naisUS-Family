"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-auth"

function text(form: FormData, key: string) {
  return String(form.get(key) || "").trim()
}

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

function safeUrl(value: string) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === "https:" ? url.toString() : null
  } catch {
    return null
  }
}

function safeImage(value: string) {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("..")) return value
  return safeUrl(value)
}

export async function savePost(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const title = text(form, "title")
  const content = text(form, "content")
  const slug = slugify(text(form, "slug") || title)
  const status = text(form, "status") === "published" ? "published" : "draft"
  if (!title || !content || !slug) throw new Error("Title, slug, and content are required")
  const data = { title, slug, content, excerpt: text(form, "excerpt") || null, status }
  if (id) await prisma.post.update({ where: { id }, data })
  else await prisma.post.create({ data })
  revalidatePath("/admin")
  revalidatePath("/blog")
  revalidatePath("/")
  revalidatePath(`/blog/${slug}`)
  redirect("/admin")
}

export async function deletePost(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.post.delete({ where: { id } })
  revalidatePath("/admin")
  revalidatePath("/blog")
  revalidatePath("/")
}

export async function saveVlog(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const title = text(form, "title")
  const slug = slugify(text(form, "slug") || title)
  const videoUrl = safeUrl(text(form, "videoUrl"))
  const status = text(form, "status") === "published" ? "published" : "draft"
  if (!title || !slug || !videoUrl) throw new Error("Add a title and a valid HTTPS video URL")
  const data = { title, slug, videoUrl, description: text(form, "description") || null, thumbnail: safeImage(text(form, "thumbnail")), status }
  if (id) await prisma.vlog.update({ where: { id }, data })
  else await prisma.vlog.create({ data })
  revalidatePath("/admin")
  revalidatePath("/vlogs")
  revalidatePath(`/vlogs/${slug}`)
  redirect("/admin")
}

export async function deleteVlog(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.vlog.delete({ where: { id } })
  revalidatePath("/admin")
  revalidatePath("/vlogs")
}

export async function saveMember(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const name = text(form, "name")
  const role = text(form, "role")
  const bio = text(form, "bio")
  if (!name || !role || !bio) throw new Error("Name, role, and bio are required")
  const social: Record<string, string> = {}
  for (const network of ["tiktok", "facebook", "instagram", "youtube"]) {
    const url = safeUrl(text(form, `social_${network}`))
    if (url) social[network] = url
  }
  const data = { name, role, bio, avatar: safeImage(text(form, "avatar")), cvUrl: safeImage(text(form, "cvUrl")), social: JSON.stringify(social), sortOrder: Number(form.get("sortOrder") || 0) }
  if (id) await prisma.member.update({ where: { id }, data })
  else await prisma.member.create({ data })
  await prisma.siteProfile.upsert({ where: { id: 1 }, update: { membersManaged: true }, create: { id: 1, membersManaged: true } })
  revalidatePath("/admin")
  revalidatePath("/members")
  revalidatePath("/")
  redirect("/admin")
}

export async function deleteMember(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.member.delete({ where: { id } })
  await prisma.siteProfile.upsert({ where: { id: 1 }, update: { membersManaged: true }, create: { id: 1, membersManaged: true } })
  revalidatePath("/admin")
  revalidatePath("/members")
  revalidatePath("/")
}

export async function saveProfile(form: FormData) {
  await requireAdmin()
  await prisma.siteProfile.upsert({
    where: { id: 1 },
    update: { displayName: text(form, "displayName"), bio: text(form, "bio"), avatar: safeImage(text(form, "avatar")) },
    create: { id: 1, displayName: text(form, "displayName") || "NaisUS Family", bio: text(form, "bio"), avatar: safeImage(text(form, "avatar")) },
  })
  revalidatePath("/admin")
  revalidatePath("/")
  revalidatePath("/members")
}
