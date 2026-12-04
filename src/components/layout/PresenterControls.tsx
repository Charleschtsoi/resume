"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import {
  narrativeChapters,
  presenterChapterOrder,
  coreStrengths,
} from "@/content/resume";
import { usePresenterMode } from "@/lib/presenter-mode";

const chapterLabels: Record<string, string> = {
  ...Object.fromEntries(narrativeChapters.map((c) => [c.id, c.label])),
  "why-fit": coreStrengths.title,
};

export function PresenterControls() {
  const pathname = usePathname();
  const { isPresenterMode, setPresenterMode } = usePresenterMode();
  const isStoryPage = pathname === "/story";
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(presenterChapterOrder[0]);

  const scrollToChapter = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      setActiveId(id);
    },
    [reduceMotion]
  );

  const currentIndex = presenterChapterOrder.indexOf(
    activeId as (typeof presenterChapterOrder)[number]
  );
  const safeIndex = currentIndex < 0 ? 0 : currentIndex;

  const goPrev = useCallback(() => {
    if (safeIndex <= 0) return;
    scrollToChapter(presenterChapterOrder[safeIndex - 1]);
  }, [safeIndex, scrollToChapter]);

  const goNext = useCallback(() => {
    if (safeIndex >= presenterChapterOrder.length - 1) return;
    scrollToChapter(presenterChapterOrder[safeIndex + 1]);
  }, [safeIndex, scrollToChapter]);

  useEffect(() => {
    if (!isPresenterMode || !isStoryPage) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.tagName === "INPUT" ||
          e.target.tagName === "TEXTAREA")
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Escape") {
        e.preventDefault();
        setPresenterMode(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPresenterMode, isStoryPage, goPrev, goNext, setPresenterMode]);

  useEffect(() => {
    if (!isPresenterMode || !isStoryPage) return;

    const ids = [...presenterChapterOrder];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [isPresenterMode, isStoryPage]);

  if (!isPresenterMode || !isStoryPage) return null;

  return (
    <div
      className="print:hidden fixed right-0 bottom-0 left-0 z-50 border-t border-white/10 bg-[var(--apple-black)]/95 px-4 py-3 backdrop-blur-xl md:px-6"
      role="toolbar"
      aria-label="Presenter navigation"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={safeIndex <= 0}
            className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition hover:border-[var(--apple-blue)] hover:bg-white/5 disabled:opacity-30"
            aria-label="Previous chapter"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={safeIndex >= presenterChapterOrder.length - 1}
            className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition hover:border-[var(--apple-blue)] hover:bg-white/5 disabled:opacity-30"
            aria-label="Next chapter"
          >
            Next →
          </button>
          <span className="font-mono text-xs text-[var(--apple-gray-300)]">
            {safeIndex + 1}/{presenterChapterOrder.length}
          </span>
          <span className="hidden text-xs text-[var(--apple-gray-300)] sm:inline">
            · ← → keys · Esc exit
          </span>
        </div>

        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 md:pb-0">
          {presenterChapterOrder.map((id) => {
            const isActive = activeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollToChapter(id)}
                aria-current={isActive ? "true" : undefined}
                className={`flex shrink-0 items-center rounded-lg border px-3 py-1 text-xs font-medium transition ${
                  isActive
                    ? "border-[var(--apple-blue)] bg-[var(--apple-blue)]/20 text-white"
                    : "border-white/15 bg-white/5 text-[var(--apple-gray-300)] hover:border-white/30"
                }`}
              >
                {chapterLabels[id] ?? id}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
