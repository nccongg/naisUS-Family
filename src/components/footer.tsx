import Link from "next/link"
import { Facebook, Instagram, Youtube, Music, Mail, Terminal } from "lucide-react"
import { DEFAULT_SITE_SOCIAL, type SiteSocialLinks } from "@/lib/site-profile"

const SOCIAL_NETWORKS = [
  { key: "tiktok", icon: Music, label: "TikTok" },
  { key: "facebook", icon: Facebook, label: "Facebook" },
  { key: "instagram", icon: Instagram, label: "Instagram" },
  { key: "youtube", icon: Youtube, label: "YouTube" },
] as const

export function Footer({ social = DEFAULT_SITE_SOCIAL }: { social?: SiteSocialLinks }) {
  const socialLinks = SOCIAL_NETWORKS.flatMap((network) => {
    const href = social[network.key]
    return href ? [{ ...network, href }] : []
  })

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#141418]/90 backdrop-blur">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 - Brand & Explore */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
              <Terminal className="h-3.5 w-3.5" />
              naisus.family
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Effort 110%, Chaos 200%. Một gia đình tech nhưng gà — build đồ vui, viết blog dạo và nhận vibe.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  /home
                </Link>
              </li>
              <li>
                <Link href="/members" className="hover:text-primary transition-colors">
                  /members
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  /blog
                </Link>
              </li>
              <li>
                <Link href="/vlogs" className="hover:text-primary transition-colors">
                  /vlogs
                </Link>
              </li>
              <li>
                <Link href="/tech" className="hover:text-primary transition-colors">
                  /tech
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 - Social */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {"// Social"}
            </h3>
            <ul className="space-y-2.5">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-card/60">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Column 3 - Policies */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {"// Policies"}
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/guidelines" className="hover:text-primary transition-colors">
                  Community Guidelines
                </Link>
              </li>
              <li className="pt-1 font-mono text-xs italic text-primary/80">
                &quot;110% Effort Compliance&quot; (meme)
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {"// Contact"}
            </h3>
            <div className="space-y-3 rounded-2xl border border-white/10 bg-card/40 p-4">
              <a
                href="mailto:contact@naisus.family"
                className="flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@naisus.family</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-mono text-primary hover:underline"
              >
                Open Feedback Form →
              </Link>
              <p className="text-xs italic text-muted-foreground">
                &quot;Report bugs — chúng tôi sẽ sửa… sớm thôi.&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} NaisUS Family — Made with ❤️ & 110% effort.</p>
          <p className="font-mono text-[11px] text-muted-foreground/80">
            STATUS: <span className="text-primary">ONLINE</span> · VIBE_CHECK: PASSED
          </p>
        </div>
      </div>
    </footer>
  )
}
