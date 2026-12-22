import { PageHeroHeader } from "@/components/cyber-bento"
import { TechExplorer } from "@/components/tech-explorer"

export const metadata = {
  title: "Tech Corner - NaisUS Family",
  description: "Tech tips, tutorials, and guides with a humorous twist",
}

export default function TechPage() {
  return (
    <div className="container py-12">
      <PageHeroHeader
        eyebrow="TECH CORNER"
        title="Tech Corner"
        description="Explore practical topics in web, mobile, AI, and DevOps."
        badge="4 domains · 9 topics"
      />
      <TechExplorer />
    </div>
  )
}
