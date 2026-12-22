"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Send, CheckCircle2, Terminal } from "lucide-react"
import { PageHeroHeader, SpotlightCard } from "@/components/cyber-bento"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    isHuman: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ name: "", email: "", message: "", isHuman: false })
      } else {
        alert("Something went wrong. Please try again later.")
      }
    } catch {
      alert("Something went wrong. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container max-w-5xl py-12">
      <PageHeroHeader
        eyebrow="CONTACT"
        title="Contact Us"
        description="Contact us about collaborations, questions, or technical issues. We will respond as soon as possible."
        badge="response_time: maybe"
      />

      {isSubmitted ? (
        <SpotlightCard className="mx-auto max-w-2xl p-10 text-center">
          <div className="space-y-4">
            <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
            <h2 className="font-display text-2xl font-bold">Thank you for contacting us!</h2>
            <p className="text-muted-foreground">
              We have received your message and will respond as soon as possible.
              <br />
              (Or at least try to, we are a small team with limited time.)
            </p>
            <Button
              onClick={() => setIsSubmitted(false)}
              variant="outline"
              className="rounded-full border-white/15"
            >
              Send Another Message
            </Button>
          </div>
        </SpotlightCard>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <SpotlightCard className="p-6">
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    {"// DIRECT MAIL"}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold">Email the Lab</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Email us directly about collaborations, questions, or technical issues.
                  </p>
                </div>
                <a
                  href="mailto:naisUSfamily@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-background/60 px-4 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  naisUSfamily@gmail.com
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-primary">
                  <Terminal className="h-4 w-4" />
                  contact-status.sh
                </div>
                <div className="space-y-2 rounded-xl border border-white/10 bg-[#111116]/90 p-4 font-mono text-xs">
                  <p className="text-muted-foreground">
                    <span className="text-primary">$</span> ping naisUSfamily@gmail.com
                  </p>
                  <p className="text-foreground">status: available for inquiries</p>
                  <p className="text-muted-foreground">
                    &quot;We welcome your questions and feedback.&quot;
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-7 md:p-8">
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {"// SEND MESSAGE"}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold">Get in Touch</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="border-white/10 bg-background/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-white/10 bg-background/60"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Write your message here..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="border-white/10 bg-background/60"
                    required
                  />
                </div>

                <div className="flex items-center space-x-2.5 rounded-xl border border-white/10 bg-background/40 px-3.5 py-2.5">
                  <input
                    type="checkbox"
                    id="isHuman"
                    checked={formData.isHuman}
                    onChange={(e) => setFormData({ ...formData, isHuman: e.target.checked })}
                    className="h-4 w-4 rounded border-white/20 accent-primary"
                    required
                  />
                  <Label htmlFor="isHuman" className="cursor-pointer text-sm font-normal">
                    I am a robot if I don&apos;t check this.
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-primary font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/40"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </SpotlightCard>
          </div>
        </div>
      )}
    </div>
  )
}
