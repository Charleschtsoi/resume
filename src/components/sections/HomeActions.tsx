"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, Printer } from "lucide-react";

type HomeActionsProps = {
  email: string;
};

export function HomeActions({ email }: HomeActionsProps) {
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
    <div className="print:hidden mt-6 flex flex-wrap items-center gap-2.5">
      <a
        id="home-download-pdf"
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] px-4 py-2 text-xs font-medium text-white transition hover:bg-[var(--apple-blue-hover)]"
      >
        <Download className="h-3.5 w-3.5" aria-hidden />
        Download PDF
      </a>
      <Link
        id="home-career-story"
        href="/story"
        className="inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-[var(--apple-black)] transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-blue)]"
      >
        Career story →
      </Link>
      <Link
        id="home-live-showcase"
        href="/showcase"
        className="inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-xs font-medium text-[var(--apple-black)] transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-blue)]"
      >
        Live showcase
      </Link>
      <button
        id="home-copy-email"
        type="button"
        onClick={handleCopyEmail}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-medium text-muted-foreground transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-black)]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
            Copied email
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden />
            Copy email
          </>
        )}
      </button>
      <button
        id="home-print-cv"
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-medium text-muted-foreground transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-black)]"
      >
        <Printer className="h-3.5 w-3.5" aria-hidden />
        Print
      </button>
    </div>
  );
}
