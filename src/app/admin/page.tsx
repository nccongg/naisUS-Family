import Link from "next/link"
import { requireAdmin } from "@/lib/admin-auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { deleteMember, deletePost, deleteVlog, saveProfile, saveTheme } from "./actions"
import { LogoutButton } from "./logout-button"
import { ConfirmDelete } from "./confirm-delete"
import { ProfileForm } from "./profile-form"
import { SavedNotice } from "./admin-toast"
import { getSiteTheme, parseSiteSocial } from "@/lib/site-profile"
import { MemberCard } from "@/components/member-card"
import { ThemeForm } from "./theme-form"

export const metadata = { title: "Admin - NaisUS Family" }

export default async function AdminPage({ searchParams }: { searchParams?: { saved?: string; q?: string; status?: string } }) {
  await requireAdmin()
  const [posts, vlogs, members, profile, theme] = await Promise.all([
    prisma.post.findMany({ where: { ...(searchParams?.status === "draft" || searchParams?.status === "published" ? { status: searchParams.status } : {}), ...(searchParams?.q?.trim() ? { OR: [{ title: { contains: searchParams.q.trim(), mode: "insensitive" } }, { slug: { contains: searchParams.q.trim(), mode: "insensitive" } }, { category: { contains: searchParams.q.trim(), mode: "insensitive" } }] } : {}) }, orderBy: { updatedAt: "desc" } }),
    prisma.vlog.findMany({ orderBy: { updatedAt: "desc" } }),
    prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.siteProfile.findUnique({ where: { id: 1 }, select: { displayName: true, bio: true, avatar: true, social: true } }),
    getSiteTheme(),
  ])

  return (
    <div className="container max-w-6xl py-10 space-y-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm text-primary">NAISUS FAMILY</p><h1 className="text-3xl font-bold">Content dashboard</h1><p className="text-muted-foreground">Manage published content and your public profile.</p></div>
        <div className="flex gap-2"><Button asChild variant="outline"><Link href="/">View website</Link></Button><LogoutButton /></div>
      </header>

      <Card>
        <CardHeader><CardTitle>Website appearance</CardTitle></CardHeader>
        <CardContent>
          <ThemeForm action={saveTheme} theme={theme} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Site profile</CardTitle></CardHeader>
        <CardContent>
          <ProfileForm
            action={saveProfile}
            displayName={profile?.displayName || "NaisUS Family"}
            avatar={profile?.avatar || ""}
            bio={profile?.bio || ""}
            social={parseSiteSocial(profile?.social)}
          />
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Blog posts</h2><Button asChild><Link href="/admin/posts/new">Write a post</Link></Button></div>
        <form className="flex flex-wrap gap-2" action="/admin" method="get"><input name="q" defaultValue={searchParams?.q || ""} placeholder="Search title, slug, category" className="h-10 min-w-56 flex-1 rounded-md border border-input bg-background px-3 text-sm" /><select name="status" defaultValue={searchParams?.status || "all"} className="h-10 rounded-md border border-input bg-background px-3 text-sm"><option value="all">All statuses</option><option value="draft">Draft</option><option value="published">Published</option></select><Button type="submit" variant="outline">Search</Button></form>
        <div className="grid gap-3">
          {posts.map(post => (
            <AdminItemRow
              key={post.id}
              title={post.title}
              subtitle={<>/{post.slug} · <span className={post.status === "published" ? "text-primary" : "text-amber-400"}>{post.status}</span></>}
              editHref={`/admin/posts/${post.id}`}
              deleteAction={deletePost}
              id={post.id}
            />
          ))}
          {!posts.length && <p className="text-muted-foreground">No posts yet.</p>}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Vlogs</h2><Button asChild><Link href="/admin/vlogs/new">Add a vlog</Link></Button></div>
        <div className="grid gap-3">
          {vlogs.map(vlog => (
            <AdminItemRow
              key={vlog.id}
              title={vlog.title}
              subtitle={<>/{vlog.slug} · <span className={vlog.status === "published" ? "text-primary" : "text-amber-400"}>{vlog.status}</span></>}
              editHref={`/admin/vlogs/${vlog.id}`}
              deleteAction={deleteVlog}
              id={vlog.id}
            />
          ))}
          {!vlogs.length && <p className="text-muted-foreground">No vlogs yet.</p>}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between"><h2 className="text-2xl font-bold">Members</h2><Button asChild variant="outline"><Link href="/admin/members/new">Add a member</Link></Button></div>
        {members.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {members.map(member => (
              <MemberCard
                key={member.id}
                hoverEffect={false}
                member={{
                  id: String(member.id),
                  name: member.name,
                  role: member.role,
                  bio: member.bio,
                  avatar: member.avatar || undefined,
                  cvUrl: member.cvUrl || undefined,
                  social: parseMemberSocial(member.social),
                }}
                footer={
                  <>
                    <span className="text-xs text-muted-foreground">Order #{member.sortOrder}</span>
                    <div className="flex items-center gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/admin/members/${member.id}`}>Edit</Link>
                      </Button>
                      <ConfirmDelete action={deleteMember} id={member.id} label={member.name} />
                    </div>
                  </>
                }
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No editable members yet. Existing built-in member cards stay visible until you add records here.</p>
        )}
      </section>

      <SavedNotice saved={searchParams?.saved} />
    </div>
  )
}

function parseMemberSocial(raw?: string | null) {
  if (!raw) return {}
  try {
    return JSON.parse(raw) as { tiktok?: string; facebook?: string; instagram?: string; youtube?: string }
  } catch {
    return {}
  }
}

function AdminItemRow({
  title,
  subtitle,
  editHref,
  deleteAction,
  id,
}: {
  title: string
  subtitle: React.ReactNode
  editHref: string
  deleteAction: (formData: FormData) => void | Promise<void>
  id: number
}) {
  return (
    <Card>
      <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={editHref}>Edit</Link>
          </Button>
          <ConfirmDelete action={deleteAction} id={id} label={title} />
        </div>
      </CardContent>
    </Card>
  )
}
