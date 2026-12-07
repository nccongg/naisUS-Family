import Link from "next/link"
import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { deleteMember, deletePost, deleteVlog, saveMember, saveProfile } from "./actions"
import { LogoutButton } from "./logout-button"
import { ConfirmDelete } from "./confirm-delete"

export const metadata = { title: "Admin - NaisUS Family" }

export default async function AdminPage() {
  await requireAdmin()
  const [posts, vlogs, members, profile] = await Promise.all([
    prisma.post.findMany({ orderBy: { updatedAt: "desc" } }),
    prisma.vlog.findMany({ orderBy: { updatedAt: "desc" } }),
    prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.siteProfile.findUnique({ where: { id: 1 } }),
  ])

  return (
    <div className="container max-w-6xl py-10 space-y-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm text-primary">NAISUS FAMILY</p><h1 className="text-3xl font-bold">Content dashboard</h1><p className="text-muted-foreground">Manage published content and your public profile.</p></div>
        <div className="flex gap-2"><Button asChild variant="outline"><Link href="/">View website</Link></Button><LogoutButton /></div>
      </header>

      <Card>
        <CardHeader><CardTitle>Site profile</CardTitle></CardHeader>
        <CardContent>
          <form action={saveProfile} className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm">Display name<Input name="displayName" defaultValue={profile?.displayName || "NaisUS Family"} required /></label>
            <label className="space-y-2 text-sm">Avatar URL (optional)<Input name="avatar" defaultValue={profile?.avatar || ""} placeholder="/images/profile.jpg" /></label>
            <label className="space-y-2 text-sm md:col-span-2">Public bio<Textarea name="bio" defaultValue={profile?.bio || ""} rows={3} /></label>
            <div><Button>Save profile</Button></div>
          </form>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Blog posts</h2><Button asChild><Link href="/admin/posts/new">Write a post</Link></Button></div>
        <div className="grid gap-3">
          {posts.map(post => <Card key={post.id}><CardContent className="flex flex-wrap items-center justify-between gap-3 p-4"><div><Link href={`/admin/posts/${post.id}`} className="font-semibold hover:text-primary">{post.title}</Link><p className="text-sm text-muted-foreground">/{post.slug} · <span className={post.status === "published" ? "text-primary" : "text-amber-400"}>{post.status}</span></p></div><ConfirmDelete action={deletePost} id={post.id} label={post.title} /></CardContent></Card>)}
          {!posts.length && <p className="text-muted-foreground">No posts yet.</p>}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Vlogs</h2><Button asChild><Link href="/admin/vlogs/new">Add a vlog</Link></Button></div>
        <div className="grid gap-3">
          {vlogs.map(vlog => <Card key={vlog.id}><CardContent className="flex flex-wrap items-center justify-between gap-3 p-4"><div><Link href={`/admin/vlogs/${vlog.id}`} className="font-semibold hover:text-primary">{vlog.title}</Link><p className="text-sm text-muted-foreground">/{vlog.slug} · <span className={vlog.status === "published" ? "text-primary" : "text-amber-400"}>{vlog.status}</span></p></div><ConfirmDelete action={deleteVlog} id={vlog.id} label={vlog.title} /></CardContent></Card>)}
          {!vlogs.length && <p className="text-muted-foreground">No vlogs yet.</p>}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Members</h2><Button asChild variant="outline"><Link href="/admin/members/new">Add a member</Link></Button></div>
        <div className="grid gap-3">
          {members.map(member => <Card key={member.id}><CardContent className="flex flex-wrap items-center justify-between gap-3 p-4"><div><Link href={`/admin/members/${member.id}`} className="font-semibold hover:text-primary">{member.name}</Link><p className="text-sm text-muted-foreground">{member.role}</p></div><ConfirmDelete action={deleteMember} id={member.id} label={member.name} /></CardContent></Card>)}
          {!members.length && <p className="text-muted-foreground">No editable members yet. Existing built-in member cards stay visible until you add records here.</p>}
        </div>
      </section>
    </div>
  )
}
