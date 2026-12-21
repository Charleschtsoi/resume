"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Download, Printer } from "lucide-react";

type HomeActionsProps = {
  email: string;
  links: {
    linkedin: string;
    github: string;
    medium: string;
  };
};

export function HomeActions({ email, links }: HomeActionsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="print:hidden mt-7 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <a
          id="home-download-pdf"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--apple-black)] px-5 py-2.5 text-xs font-medium text-[#f6f4ef] transition hover:bg-[#2a2a28]"
        >
          <Download className="h-3.5 w-3.5" aria-hidden />
          Download PDF
        </a>
        <Link
          id="home-career-story"
          href="/story"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-5 py-2.5 text-xs font-medium text-[var(--apple-black)] transition hover:border-[var(--apple-black)]"
        >
          Career story
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
        <Link
          id="home-live-showcase"
          href="/showcase"
          className="inline-flex items-center rounded-full px-3 py-2.5 text-xs font-medium text-muted-foreground transition hover:text-[var(--apple-black)]"
        >
          Showcase
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <button
          id="home-copy-email"
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--apple-black)] transition hover:text-[var(--apple-blue)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden />
              Copied {email}
            </>
          ) : (
            <>
              {email}
              <Copy className="h-3 w-3 text-muted-foreground" aria-hidden />
            </>
          )}
        </button>
        <span className="text-border" aria-hidden>
          /
        </span>
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-[var(--apple-black)]"
        >
          LinkedIn
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-[var(--apple-black)]"
        >
          GitHub
        </a>
        <a
          href={links.medium}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-[var(--apple-black)]"
        >
          Medium
        </a>
        <button
          id="home-print-cv"
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1 transition hover:text-[var(--apple-black)]"
        >
          <Printer className="h-3 w-3" aria-hidden />
          Print CV
        </button>
      </div>
    </div>
  );
}
