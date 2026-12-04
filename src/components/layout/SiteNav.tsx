"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile, navLinks, footerLinks } from "@/content/resume";
import { usePresenterMode } from "@/lib/presenter-mode";

const detailLinks = footerLinks.filter(
  (l) => l.href !== "/" && l.href !== "/story" && l.href !== "/contact"
);

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { isPresenterMode, togglePresenterMode } = usePresenterMode();
  const isStory = pathname === "/story";
  const isLightPage = !isStory;
  const minimalNav = isPresenterMode && isStory;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClassName = scrolled
    ? isLightPage
      ? "border-b border-border/60 bg-[var(--apple-gray-100)]/90 backdrop-blur-xl"
      : "border-b border-white/10 bg-[var(--apple-black)]/80 backdrop-blur-xl"
    : isLightPage
      ? "border-b border-border/40 bg-[var(--apple-gray-100)]/80 backdrop-blur-xl"
      : "bg-transparent";

  if (reduceMotion) {
    return (
      <header className={`print:hidden fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${navClassName}`}>
        <NavInner
          pathname={pathname}
          isStory={isStory}
          isLightPage={isLightPage}
          minimalNav={minimalNav}
          isPresenterMode={isPresenterMode}
          onTogglePresent={togglePresenterMode}
        />
      </header>
    );
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`print:hidden fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${navClassName}`}
    >
      <NavInner
        pathname={pathname}
        isStory={isStory}
        isLightPage={isLightPage}
        minimalNav={minimalNav}
        isPresenterMode={isPresenterMode}
        onTogglePresent={togglePresenterMode}
      />
    </motion.header>
  );
}

function NavInner({
  pathname,
  isStory,
  isLightPage,
  minimalNav,
  isPresenterMode,
  onTogglePresent,
}: {
  pathname: string;
  isStory: boolean;
  isLightPage: boolean;
  minimalNav: boolean;
  isPresenterMode: boolean;
  onTogglePresent: () => void;
}) {
  const useDarkText = isLightPage;
  const visibleLinks = minimalNav
    ? navLinks.filter((l) => l.href === "/story" || l.href === "/contact")
    : navLinks;

  return (
    <>
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-6 md:h-16 md:px-12">
        <Link
          href="/"
          className={`text-sm font-semibold tracking-tight md:text-base ${
            useDarkText ? "text-[var(--apple-black)]" : "text-[var(--apple-gray-100)]"
          }`}
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {visibleLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm transition-colors ${
                  isActive
                    ? "font-medium text-[var(--apple-blue)]"
                    : useDarkText
                      ? "text-[var(--apple-gray-400)] hover:text-[var(--apple-black)]"
                      : "text-[var(--apple-gray-300)] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {minimalNav && (
            <details className="relative group">
              <summary className="cursor-pointer list-none text-sm text-[var(--apple-gray-300)] hover:text-white">
                Details
              </summary>
              <div className="absolute top-full left-0 mt-2 min-w-[140px] rounded-lg border border-white/10 bg-[var(--apple-black)] py-2 shadow-xl">
                {detailLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2 text-sm text-[var(--apple-gray-300)] hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {isStory && (
            <button
              id="toggle-presenter-mode"
              type="button"
              onClick={onTogglePresent}
              aria-pressed={isPresenterMode}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                isPresenterMode
                  ? "border-[var(--apple-blue)] bg-[var(--apple-blue)] text-white"
                  : useDarkText
                    ? "border-border text-[var(--apple-gray-400)] hover:border-[var(--apple-blue)] hover:text-[var(--apple-black)]"
                    : "border-white/25 text-[var(--apple-gray-100)] hover:border-white/50"
              }`}
            >
              {isPresenterMode ? "Presenting" : "Present"}
            </button>
          )}
          {!minimalNav && (
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                useDarkText
                  ? "border-border bg-white text-[var(--apple-black)] hover:border-[var(--apple-blue)] hover:text-[var(--apple-blue)]"
                  : "border-white/25 text-[var(--apple-gray-100)] hover:border-white/50 hover:text-white"
              }`}
            >
              PDF
            </a>
          )}
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className={`flex flex-wrap justify-center gap-x-4 gap-y-1 border-t px-4 py-2 md:hidden ${
          useDarkText ? "border-border/60" : "border-white/10"
        }`}
      >
        {visibleLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`text-xs ${
                isActive
                  ? "font-medium text-[var(--apple-blue)]"
                  : useDarkText
                    ? "text-[var(--apple-gray-400)]"
                    : "text-[var(--apple-gray-300)]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
