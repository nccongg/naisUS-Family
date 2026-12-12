import { MemberCard } from "@/components/member-card"
import { BentoReveal, PageHeroHeader } from "@/components/cyber-bento"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

const members = [
  {
    id: "1",
    name: "C",
    role: "Head of intern - Full Snake Development",
    bio: "Xếp của các loại intern. Chuyên viết code như rắn bò, nhưng code vẫn chạy được... đôi khi.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      facebook: "https://facebook.com",
    },
  },
  {
    id: "2",
    name: "N",
    role: "Intern lắc cắc - Content Engineer",
    bio: "Chuyên tạo content nhưng đôi khi content tạo ra chính mình cũng không hiểu.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
    },
  },
  {
    id: "3",
    name: "H",
    role: "HR-Designer - Thư kí intern",
    bio: "Làm HR, làm Designer, làm Thư kí... tất cả đều ở mức intern nhưng vẫn hoàn thành tốt công việc.",
    avatar: "/images/members/meme-rong-3-dau.jpg",
    social: {
      tiktok: "https://tiktok.com",
      instagram: "https://instagram.com",
    },
  },
]

export const metadata = {
  title: "Members - NaisUS Family",
  description: "Meet the chaos-makers behind NaisUS Family",
}

export default async function MembersPage() {
  let dynamicMembers: Awaited<ReturnType<typeof prisma.member.findMany>> = []
  let membersManaged = false
  try {
    const [records, profile] = await Promise.all([
      prisma.member.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.siteProfile.findUnique({ where: { id: 1 } }),
    ])
    dynamicMembers = records
    membersManaged = profile?.membersManaged || false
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
        description="Những thành viên đang góp phần tạo nên chaos 200% của chúng tôi."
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
