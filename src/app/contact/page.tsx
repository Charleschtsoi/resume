import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content/resume";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description:
    "Get in touch with Charles Tsoi — AI, machine learning, and app development. Open to senior roles and collaborations.",
};

export default function ContactPage() {
  const emailApiEnabled = Boolean(process.env.RESEND_API_KEY);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--apple-gray-100)] pt-28 pb-16 md:pt-24"
    >
      <div className="mx-auto max-w-[1040px] px-6 md:px-12">
        <header>
          <p className="section-label">Contact</p>
          <h1 className="mt-3 text-headline font-semibold tracking-tight text-[var(--apple-black)]">
            Let&apos;s talk.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {profile.ctaTagline}
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block text-lg font-medium text-[var(--apple-blue)] hover:underline"
                  >
                    {profile.email}
                  </a>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Location &amp; Languages
                  </p>
                  <p className="mt-1 text-base text-[var(--apple-black)]">
                    {profile.location}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {profile.languages.join(" · ")}
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Current role
                  </p>
                  <p className="mt-1 text-sm text-[var(--apple-black)]">
                    {profile.currentOccupation} · Airport Authority Hong Kong
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {profile.availabilityLine}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
                <Button
                  asChild
                  size="sm"
                  className="bg-[var(--apple-blue)] text-white hover:bg-[var(--apple-blue-hover)]"
                >
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download PDF
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={profile.links.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Medium
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <Link href="/work">Selected work →</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/showcase">Live deployments →</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/story">Career story →</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              recipientEmail={profile.email}
              emailApiEnabled={emailApiEnabled}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
