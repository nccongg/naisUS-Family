import Image from "next/image"
import { Facebook, Instagram, Youtube, Music, FileText } from "lucide-react"
import { SpotlightCard } from "@/components/cyber-bento"

interface Member {
  id: string
  name: string
  role: string
  bio: string
  avatar?: string
  cvUrl?: string
  social?: {
    tiktok?: string
    facebook?: string
    instagram?: string
    youtube?: string
  }
}

interface MemberCardProps {
  member: Member
  footer?: React.ReactNode
  hoverEffect?: boolean
}

export function MemberCard({ member, footer, hoverEffect = true }: MemberCardProps) {
  // Crop the three-headed dragon image to the right position.
  const isDragonImage = member.avatar?.includes("meme-rong-3-dau")

  const getDragonTransform = () => {
    if (!isDragonImage) return "translateX(0%)"
    const translateX = member.id === "1" ? "0%" : member.id === "2" ? "-33.33%" : "-66.66%"
    return `translateX(${translateX})`
  }

  const getDragonObjectPosition = () => {
    if (!isDragonImage) return "center center"
    if (member.id === "1") return "left 30%"
    if (member.id === "2") return "center 30%"
    return "right 30%"
  }

  const socialItems = [
    { key: "tiktok", href: member.social?.tiktok, Icon: Music, label: "TikTok" },
    { key: "facebook", href: member.social?.facebook, Icon: Facebook, label: "Facebook" },
    { key: "instagram", href: member.social?.instagram, Icon: Instagram, label: "Instagram" },
    { key: "youtube", href: member.social?.youtube, Icon: Youtube, label: "YouTube" },
  ].filter((item): item is { key: string; href: string; Icon: typeof Music; label: string } => Boolean(item.href))

  return (
    <SpotlightCard
      zoom={hoverEffect}
      className="h-full"
    >
      <div className="flex h-full flex-col">
        <div className="relative h-64 w-full overflow-hidden border-b border-white/10 bg-background/60">
          {member.avatar ? (
            isDragonImage ? (
              <div className="relative h-full w-full overflow-hidden">
                <div
                  className="absolute h-full w-[300%]"
                  style={{ transform: getDragonTransform() }}
                >
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: getDragonObjectPosition() }}
                    sizes="(max-width: 768px) 100vw, 320px"
                    unoptimized
                  />
                </div>
              </div>
            ) : (
              <Image
                src={member.avatar}
                alt={member.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
            )
          ) : (
            <div className="flex h-full items-center justify-center bg-cyber-dots font-display text-6xl font-bold text-primary/70">
              {member.name.charAt(0)}
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="font-display text-xl font-bold tracking-tight">{member.name}</h3>
            <span className="shrink-0 rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
              active
            </span>
          </div>
          <p className="mb-3 font-mono text-xs text-primary/90">{member.role}</p>
          <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {member.bio}
          </p>

          {(socialItems.length > 0 || member.cvUrl) && (
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-1.5">
                {socialItems.map(({ key, href, Icon, label }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-background/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              {member.cvUrl && (
                <a
                  href={member.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                >
                  <FileText className="h-3.5 w-3.5" />
                  CV
                </a>
              )}
            </div>
          )}
        </div>

        {footer && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-background/60 px-6 py-3">
            {footer}
          </div>
        )}
      </div>
    </SpotlightCard>
  )
}
