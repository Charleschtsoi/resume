import Link from "next/link";
import { footerLinks, profile } from "@/content/resume";

export function PageFooter() {
  return (
    <footer className="print:hidden border-t border-[var(--obsidian-border)] bg-[var(--obsidian)] px-6 py-14 text-[var(--obsidian-muted)] md:px-10">
      <div className="mx-auto grid max-w-[1140px] gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl tracking-tight text-[var(--obsidian-text)]">
            {profile.name}
          </p>
          <p className="mt-1.5 text-sm text-[#d6d3cb]">{profile.title}</p>
          <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-[var(--obsidian-muted)] uppercase">
            HKG · {profile.location} · {profile.languages.join(" / ")}
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--obsidian-muted)] uppercase">
            Portfolio
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[#d6d3cb] transition-colors hover:text-[var(--obsidian-accent)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--obsidian-muted)] uppercase">
            Elsewhere
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="text-[#d6d3cb] transition-colors hover:text-[var(--obsidian-accent)]"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d6d3cb] transition-colors hover:text-[var(--obsidian-accent)]"
              >
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d6d3cb] transition-colors hover:text-[var(--obsidian-accent)]"
              >
                GitHub ↗
              </a>
            </li>
            <li>
              <a
                href={profile.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d6d3cb] transition-colors hover:text-[var(--obsidian-accent)]"
              >
                Medium ↗
              </a>
            </li>
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--obsidian-accent)] transition-colors hover:underline"
              >
                Download PDF ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
