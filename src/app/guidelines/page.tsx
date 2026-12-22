import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Community Guidelines - NaisUS Family",
  description: "Community Guidelines for NaisUS Family",
}

export default function GuidelinesPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Community Guidelines</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Welcome to NaisUS Family!</h2>
          <p className="text-muted-foreground">
            NaisUS Family is a technology community. To keep this space positive and welcoming, please follow these guidelines:
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Be Respectful</h2>
          <p className="text-muted-foreground">
            Treat everyone in the community with respect, regardless of their skill level, experience, or background.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. Share Knowledge</h2>
          <p className="text-muted-foreground">
            Share your knowledge and experience. Everyone has something to learn from one another!
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Communicate Thoughtfully</h2>
          <p className="text-muted-foreground">
            Keep discussions constructive and make sure your contributions do not target or demean others.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. No Spam or Self-Promotion</h2>
          <p className="text-muted-foreground">
            Avoid spam and excessive promotion. Sharing your projects is welcome; just do not overdo it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Report Issues</h2>
          <p className="text-muted-foreground">
            If you see inappropriate behavior, please{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact us
            </Link>
            .
          </p>
        </section>

        <section className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Remember</h2>
          <p className="text-lg text-muted-foreground italic">Respect one another, share knowledge, and help keep the community positive.</p>
        </section>
      </div>

      <div className="mt-8">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}

