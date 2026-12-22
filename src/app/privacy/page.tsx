import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy - NaisUS Family",
  description: "Privacy Policy for NaisUS Family website",
}

export default function PrivacyPage() {
  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground">
            We collect information when you use our website, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Information you provide when contacting us</li>
            <li>Website usage data (cookies and analytics)</li>
            <li>Information submitted through forms</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
          <p className="text-muted-foreground">
            We use this information to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Improve the visitor experience</li>
            <li>Respond to your requests and questions</li>
            <li>Send website updates, if you have opted in</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Data Protection</h2>
          <p className="text-muted-foreground">
            We work to protect your personal information and do not share it with third parties
            without your consent.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Contact Us</h2>
          <p className="text-muted-foreground">
            If you have questions about this Privacy Policy, please contact us through our{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact form
            </Link>
            .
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

