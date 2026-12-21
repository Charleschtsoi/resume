import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteNav } from "@/components/layout/SiteNav";
import { SkipLink } from "@/components/layout/SkipLink";
import { PageFooter } from "@/components/layout/PageFooter";
import { PresenterShell } from "@/components/providers/PresenterShell";
import { education, profile } from "@/content/resume";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: `${profile.name} — ${profile.seoTitle}`,
  description: profile.seoDescription,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Charles Tsoi",
    "AI Product Owner",
    "Solutions Architecture",
    "LLM Agents",
    "Event-Driven Architecture",
    "Solace",
    "Apple",
    "Airport Authority Hong Kong",
    "Hong Kong",
  ],
  openGraph: {
    title: `${profile.name} — ${profile.seoTitle}`,
    description: profile.tagline,
    url: profile.siteUrl,
    siteName: `${profile.name} — Career Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.seoTitle}`,
    description: profile.tagline,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.currentOccupation,
  description: profile.seoDescription,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  knowsLanguage: profile.languages,
  alumniOf: education.map((edu) => ({
    "@type": "CollegeOrUniversity",
    name: edu.school,
  })),
  sameAs: [
    profile.links.linkedin,
    profile.links.github,
    profile.links.medium,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className={`${GeistSans.className} min-h-full`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PresenterShell>
          <SkipLink />
          <SiteNav />
          {children}
          <PageFooter />
        </PresenterShell>
      </body>
    </html>
  );
}
