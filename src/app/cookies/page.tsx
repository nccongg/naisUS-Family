import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Cookie Policy - NaisUS Family",
  description: "Cookie Policy for NaisUS Family website",
}

export default function CookiesPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">What Are Cookies?</h2>
          <p className="text-muted-foreground">
            Cookies are small files stored on your device when you visit a website.
            They help the site work properly and provide information about how it is used.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">How We Use Cookies</h2>
          <p className="text-muted-foreground">
            We use cookies to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Remember your preferences, such as the light or dark theme</li>
            <li>Understand how the site is used so we can improve it</li>
            <li>Keep the website working correctly</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Types of Cookies We Use</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">Essential Cookies</h3>
              <p className="text-muted-foreground">
                These cookies are required for the website to work and cannot be disabled here.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Analytics Cookies</h3>
              <p className="text-muted-foreground">
                These help us understand how the site is used so we can improve its content and experience.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Managing Cookies</h2>
          <p className="text-muted-foreground">
            You can manage cookies through your browser settings. Disabling them may affect
            how the website functions.
          </p>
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

