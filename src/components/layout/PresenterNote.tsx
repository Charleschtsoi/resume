"use client";

import { usePresenterMode } from "@/lib/presenter-mode";

type PresenterNoteProps = {
  text?: string;
  label?: string;
  className?: string;
};

/**
 * Renders interview talk-track cues exclusively when Presenter Mode is active.
 * Keeps public recruiter/hiring-manager views crisp and free of coaching prompts.
 */
export function PresenterNote({
  text,
  label = "Presenter note",
  className = "",
}: PresenterNoteProps) {
  const { isPresenterMode } = usePresenterMode();

  if (!isPresenterMode || !text) return null;

  return (
    <div
      className={`print:hidden speaker-note rounded-r-lg bg-[var(--apple-blue)]/5 py-2 pr-3 ${className}`}
    >
      <p className="text-[11px] font-medium tracking-wider text-[var(--apple-blue)] uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
