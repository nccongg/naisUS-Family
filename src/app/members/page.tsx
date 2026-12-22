import { MemberCard } from "@/components/member-card"
import { BentoReveal, PageHeroHeader } from "@/components/cyber-bento"
import { prisma } from "@/lib/prisma"
import { unstable_cache } from "next/cache"

export const dynamic = "force-dynamic"

const members = [
  {
    id: "1",
    name: "C",
    role: "Development Lead",
    bio: "Leads the development team and supports members as they build and maintain projects.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      facebook: "https://facebook.com",
    },
  },
  {
    id: "2",
    name: "N",
    role: "Content Engineer",
    bio: "Develops and maintains content across the team's communication channels.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
  },
  {
    id: "3",
    name: "H",
    role: "HR and Design",
    bio: "Supports team operations and creates design assets for our projects.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      instagram: "https://instagram.com",
    },
  },
]

const getMemberPageData = unstable_cache(async () => {
  const [records, profile] = await Promise.all([
    prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.siteProfile.findUnique({ where: { id: 1 } }),
  ])
  return { records, membersManaged: profile?.membersManaged || false }
}, ["member-page-data"], { revalidate: 300, tags: ["members", "site-profile"] })

export const metadata = {
  title: "Members - NaisUS Family",
  description: "Meet the members, learn about their roles, and connect with the NaisUS Family team.",
}

export default async function MembersPage() {
  let dynamicMembers: Awaited<ReturnType<typeof prisma.member.findMany>> = []
  let membersManaged = false
  try {
    const data = await getMemberPageData()
    dynamicMembers = data.records
    membersManaged = data.membersManaged
  } catch {}

  const visibleMembers =
    membersManaged || dynamicMembers.length
      ? dynamicMembers.map((member) => ({
          id: String(member.id),
          name: member.name,
          role: member.role,
          bio: member.bio,
          avatar: member.avatar || undefined,
          cvUrl: member.cvUrl || undefined,
          social: (() => {
            try {
              return JSON.parse(member.social || "{}")
            } catch {
              return {}
            }
          })(),
        }))
      : members

  return (
    <div className="container py-12">
      <PageHeroHeader
        eyebrow="THE SQUAD"
        title="Meet the Family"
        description="Meet the members, explore their roles, and see what each person brings to the team."
        badge={`${visibleMembers.length} active members`}
      />

      {visibleMembers.length ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member, idx) => (
            <BentoReveal key={member.id} delay={Math.min(idx * 0.06, 0.3)}>
              <MemberCard member={member} />
            </BentoReveal>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bento-surface py-16 text-center">
          <p className="font-mono text-sm text-muted-foreground">No members to display yet.</p>
        </div>
      )}
    </div>
  )
}
