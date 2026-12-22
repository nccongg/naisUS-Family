"use server"

import { revalidatePath, revalidateTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/admin-auth"
import { SITE_SOCIAL_NETWORKS } from "@/lib/site-profile"

export type ActionResult = {
  ok: boolean
  message: string
}

export type ProfileActionResult = ActionResult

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

export async function savePost(form: FormData): Promise<ActionResult> {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const title = text(form, "title")
  const content = text(form, "content")
  const slug = slugify(text(form, "slug") || title)
  const status = text(form, "status") === "published" ? "published" : "draft"
  if (!title || !content || !slug) {
    return { ok: false, message: "Title, slug, and content are required." }
  }
  const data = { title, slug, content, excerpt: text(form, "excerpt") || null, author: text(form, "author") || "NaisUS Family", thumbnail: safeImage(text(form, "thumbnail")), category: text(form, "category") || null, status }
  try {
    if (id) await prisma.post.update({ where: { id }, data })
    else await prisma.post.create({ data })
    revalidatePath("/admin")
    revalidatePath("/blog")
    revalidatePath("/")
    revalidatePath(`/blog/${slug}`)
    revalidateTag("blog-posts")
    revalidateTag("home-data")
    return { ok: true, message: "Blog post saved successfully." }
  } catch {
    return { ok: false, message: "Could not save blog post. Check that the slug is unique." }
  }
}

export async function deletePost(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.post.delete({ where: { id } })
  revalidatePath("/admin")
  revalidatePath("/blog")
  revalidatePath("/")
  revalidateTag("blog-posts")
  revalidateTag("home-data")
}

export async function saveVlog(form: FormData): Promise<ActionResult> {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const title = text(form, "title")
  const slug = slugify(text(form, "slug") || title)
  const videoUrl = safeUrl(text(form, "videoUrl"))
  const status = text(form, "status") === "published" ? "published" : "draft"
  if (!title || !slug || !videoUrl) {
    return { ok: false, message: "Add a title and a valid HTTPS video URL." }
  }
  const data = { title, slug, videoUrl, description: text(form, "description") || null, thumbnail: safeImage(text(form, "thumbnail")), status }
  try {
    if (id) await prisma.vlog.update({ where: { id }, data })
    else await prisma.vlog.create({ data })
    revalidatePath("/admin")
    revalidatePath("/vlogs")
    revalidatePath(`/vlogs/${slug}`)
    revalidateTag("home-data")
    return { ok: true, message: "Vlog saved successfully." }
  } catch {
    return { ok: false, message: "Could not save vlog. Check that the slug is unique." }
  }
}

export async function deleteVlog(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.vlog.delete({ where: { id } })
  revalidatePath("/admin")
  revalidatePath("/vlogs")
  revalidateTag("home-data")
}

export async function saveMember(form: FormData): Promise<ActionResult> {
  await requireAdmin()
  const id = Number(form.get("id") || 0)
  const name = text(form, "name")
  const role = text(form, "role")
  const bio = text(form, "bio")
  if (!name || !role || !bio) {
    return { ok: false, message: "Name, role, and bio are required." }
  }
  const social: Record<string, string> = {}
  for (const network of ["tiktok", "facebook", "instagram", "youtube"]) {
    const url = safeUrl(text(form, `social_${network}`))
    if (url) social[network] = url
  }
  const data = { name, role, bio, avatar: safeImage(text(form, "avatar")), cvUrl: safeImage(text(form, "cvUrl")), social: JSON.stringify(social), sortOrder: Number(form.get("sortOrder") || 0) }
  try {
    const memberWrite = id
      ? prisma.member.update({ where: { id }, data })
      : prisma.member.create({ data })
    await prisma.$transaction([
      memberWrite,
      prisma.siteProfile.upsert({ where: { id: 1 }, update: { membersManaged: true }, create: { id: 1, membersManaged: true } }),
    ])
    revalidatePath("/admin")
    revalidatePath("/members")
    revalidatePath("/")
    revalidateTag("members")
    revalidateTag("home-data")
    return { ok: true, message: "Member saved successfully." }
  } catch {
    return { ok: false, message: "Could not save member. Please try again." }
  }
}

export async function deleteMember(form: FormData) {
  await requireAdmin()
  const id = Number(form.get("id"))
  if (id) await prisma.member.delete({ where: { id } })
  await prisma.siteProfile.upsert({ where: { id: 1 }, update: { membersManaged: true }, create: { id: 1, membersManaged: true } })
  revalidatePath("/admin")
  revalidatePath("/members")
  revalidatePath("/")
  revalidateTag("members")
  revalidateTag("home-data")
}

export async function saveProfile(form: FormData): Promise<ActionResult> {
  await requireAdmin()
  const displayName = text(form, "displayName")
  if (!displayName) {
    return { ok: false, message: "Display name is required." }
  }
  const avatarInput = text(form, "avatar")
  const avatar = safeImage(avatarInput)
  if (avatarInput && !avatar) {
    return { ok: false, message: "Avatar URL must start with / or https://." }
  }
  const social: Record<string, string> = {}
  for (const network of SITE_SOCIAL_NETWORKS) {
    const rawUrl = text(form, `social_${network}`)
    if (!rawUrl) continue
    const validUrl = safeUrl(rawUrl)
    if (!validUrl) {
      return { ok: false, message: `Invalid ${network} URL. Please use a valid https:// URL.` }
    }
    social[network] = validUrl
  }
  const serializedSocial = JSON.stringify(social)
  try {
    await prisma.siteProfile.upsert({
      where: { id: 1 },
      update: { displayName, bio: text(form, "bio"), avatar, social: serializedSocial },
      create: { id: 1, displayName: displayName || "NaisUS Family", bio: text(form, "bio"), avatar, social: serializedSocial },
    })
    revalidatePath("/", "layout")
    revalidatePath("/admin")
    revalidatePath("/")
    revalidatePath("/members")
    revalidateTag("site-profile")
    revalidateTag("home-data")
    return { ok: true, message: "Site profile saved successfully." }
  } catch (error) {
    console.error("saveProfile failed:", error)
    return { ok: false, message: "Could not save site profile. Please try again." }
  }
}

export async function saveTheme(form: FormData): Promise<ActionResult> {
  await requireAdmin()
  const theme = text(form, "theme")
  if (theme !== "light" && theme !== "dark") {
    return { ok: false, message: "Choose a valid theme." }
  }
  try {
    await prisma.siteProfile.upsert({
      where: { id: 1 },
      update: { theme },
      create: { id: 1, theme },
    })
    revalidatePath("/", "layout")
    revalidateTag("site-profile")
    revalidateTag("site-theme")
    return { ok: true, message: `Website theme set to ${theme}.` }
  } catch {
    return { ok: false, message: "Could not save the website theme." }
  }
}
