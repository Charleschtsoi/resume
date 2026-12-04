import Link from "next/link";
import { footerLinks, profile } from "@/content/resume";

export function PageFooter() {
  return (
    <footer className="print:hidden border-t border-border bg-[var(--apple-black)] px-6 py-12 text-[var(--apple-gray-300)] md:px-12">
      <div className="mx-auto flex max-w-[980px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm">{profile.title}</p>
          <p className="mt-1 text-xs text-[var(--apple-gray-300)]/80">
            {profile.location} · {profile.languages.join(" / ")}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--apple-blue)]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--apple-blue)]"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--apple-blue)]"
          >
            GitHub
          </a>
          <a
            href={profile.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--apple-blue)]"
          >
            Medium
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--apple-blue)]"
          >
            Download PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
