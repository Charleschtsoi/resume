"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  CornerDownLeft,
  Loader2,
  RotateCcw,
} from "lucide-react";
import type { ChatMode, Citation } from "@/lib/recruiter-ai";
import type { KnowledgeMeta } from "@/lib/knowledge";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  mode: ChatMode;
  content: string;
  citations?: Citation[];
  engine?: "openai" | "gemini" | "built-in";
  providerModel?: string;
};

const SAMPLE_JD = `AI Product Owner / Solutions Architect (Hong Kong)
Drive enterprise GenAI and LLM agent adoption across regulated business units.

Responsibilities:
- Own product roadmap and requirements for internal LLM agents and workflow automation
- Define API integration contracts and event-driven messaging patterns across legacy and cloud systems
- Lead vendor technical due diligence (Microsoft ecosystem, security, scalability)
- Partner closely with engineering teams and senior stakeholders across APAC (English & Cantonese)

Preferred:
- Track record shipping AI/ML or mobile products in production
- Hands-on familiarity with Python, modern web/mobile stacks, and Agile/Scrum (PMP / PSPO)`;

const QUICK_QUESTIONS = [
  "Production AI systems shipped?",
  "Solace & architecture work?",
  "Hands-on GitHub code?",
  "Medium essays on AI agents?",
];

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[var(--obsidian-text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-[#d8d5cd]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const cleanUrl = part.replace(/[.,;]+$/, "");
      const trailing = part.slice(cleanUrl.length);
      return (
        <span key={i}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--obsidian-accent)] underline-offset-2 hover:underline break-all"
          >
            {cleanUrl.replace(/^https?:\/\//, "")}
          </a>
          {trailing}
        </span>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function FormattedAnswer({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: number) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul key={`ul-${keyPrefix}`} className="mt-2 space-y-1.5">
        {bulletBuffer.map((item, idx) => (
          <li
            key={idx}
            className="flex gap-2.5 text-[13px] leading-relaxed text-[#d4d1c9]"
          >
            <span
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--obsidian-accent)]"
              aria-hidden
            />
            <span>{renderInlineFormatting(item)}</span>
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets(index);
      return;
    }

    if (line.startsWith("### ")) {
      flushBullets(index);
      blocks.push(
        <h4
          key={`h-${index}`}
          className="mt-4 first:mt-0 font-mono text-[11px] font-medium tracking-wider text-[var(--obsidian-accent)] uppercase"
        >
          {line.slice(4)}
        </h4>
      );
      return;
    }

    if (line.startsWith("## ")) {
      flushBullets(index);
      blocks.push(
        <h4
          key={`h2-${index}`}
          className="mt-4 first:mt-0 text-sm font-semibold text-[var(--obsidian-text)]"
        >
          {line.slice(3)}
        </h4>
      );
      return;
    }

    if (line.startsWith("- ") || line.startsWith("• ")) {
      bulletBuffer.push(line.slice(2).trim());
      return;
    }

    flushBullets(index);
    blocks.push(
      <p
        key={`p-${index}`}
        className="mt-2 first:mt-0 text-[13px] leading-relaxed text-[#dedbd3]"
      >
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushBullets(lines.length);
  return <div>{blocks}</div>;
}

export function RecruiterAssistant() {
  const [mode, setMode] = useState<ChatMode>("jd-fit");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [meta, setMeta] = useState<KnowledgeMeta | null>(null);
  const [providerMode, setProviderMode] = useState<
    "openai" | "gemini" | "built-in" | null
  >(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/recruiter-chat");
        if (!res.ok) return;
        const data = (await res.json()) as {
          providerMode?: "openai" | "gemini" | "built-in";
          knowledgeMeta?: KnowledgeMeta | null;
        };
        if (cancelled) return;
        if (data.providerMode) setProviderMode(data.providerMode);
        if (data.knowledgeMeta) setMeta(data.knowledgeMeta);
      } catch {
        // Non-blocking status lookup
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      threadEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length]);

  async function submitPrompt(promptText: string, submitMode: ChatMode) {
    const cleaned = promptText.trim();
    if (!cleaned || loading) return;

    setError("");
    setLoading(true);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      mode: submitMode,
      content: cleaned,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");

    try {
      const response = await fetch("/api/recruiter-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: submitMode,
          input: cleaned,
          history: messages.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? ((await response.json()) as {
            answer?: string;
            citations?: Citation[];
            engine?: "openai" | "gemini" | "built-in";
            providerModel?: string;
            kind?: "jd-analysis" | "qa" | "prompt-guidance";
            knowledgeMeta?: KnowledgeMeta;
            error?: string;
          })
        : {};

      if (!response.ok || !data.answer) {
        throw new Error(
          data.error ||
            `Unable to generate a response right now (HTTP ${response.status}).`
        );
      }

      if (data.knowledgeMeta) setMeta(data.knowledgeMeta);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        mode: submitMode,
        content: data.answer,
        citations: data.citations ?? [],
        engine: data.engine,
        providerModel: data.providerModel,
      };

      setMessages([...nextMessages, assistantMsg]);
      if (submitMode === "jd-fit" && data.kind !== "prompt-guidance") {
        setMode("qa");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setMessages(messages);
      setInput(cleaned);
    } finally {
      setLoading(false);
    }
  }

  function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void submitPrompt(input, mode);
  }

  async function handleCopyAnswer(msg: ChatMessage) {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard error
    }
  }

  function handleTrySampleJd() {
    setMode("jd-fit");
    setInput(SAMPLE_JD);
    void submitPrompt(SAMPLE_JD, "jd-fit");
  }

  function handleReset() {
    setMessages([]);
    setError("");
    setInput("");
    setMode("jd-fit");
    inputRef.current?.focus();
  }

  const engineLabel =
    providerMode === "openai"
      ? "OPENAI · LIVE"
      : providerMode === "gemini"
        ? "GEMINI · LIVE"
        : "RETRIEVAL · LIVE";

  const telemetryLine = meta
    ? `RESUME ${String(meta.experienceCount).padStart(2, "0")}  /  GITHUB ${String(
        meta.githubRepoCount
      ).padStart(2, "0")}  /  MEDIUM ${String(meta.mediumArticleCount).padStart(2, "0")}`
    : "RESUME 07  /  GITHUB LIVE  /  MEDIUM LIVE";

  return (
    <aside
      id="recruiter-ai"
      aria-labelledby="recruiter-ai-heading"
      className="print:hidden scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--obsidian-border)] bg-[var(--obsidian)] text-[var(--obsidian-text)] shadow-[0_24px_56px_-28px_rgba(17,18,20,0.55)]"
    >
      {/* Architectural Telemetry Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--obsidian-border)] bg-[#0c0d0f] px-5 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--obsidian-accent)]"
            aria-hidden
          />
          <h2
            id="recruiter-ai-heading"
            className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--obsidian-text)] uppercase"
          >
            Role-Fit Briefing Desk
          </h2>
        </div>
        <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--obsidian-muted)]">
          {engineLabel}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-serif text-2xl leading-tight tracking-tight text-[var(--obsidian-text)]">
            Paste a job description.
          </p>
          <p className="font-mono text-[10px] tracking-[0.06em] text-[var(--obsidian-muted)]">
            {telemetryLine}
          </p>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[var(--obsidian-muted)]">
          Maps role requirements against Charles&apos;s resume, live GitHub
          repositories, and Medium essays — with honest gaps and clickable proof.
        </p>

        {/* Segmented Mode Switcher */}
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--obsidian-border)] pb-3"
          role="tablist"
          aria-label="Briefing mode"
        >
          <div className="inline-flex rounded-lg border border-[var(--obsidian-border)] bg-[#0c0d0f] p-0.5">
            <button
              id="ai-tab-jd"
              type="button"
              role="tab"
              aria-selected={mode === "jd-fit"}
              onClick={() => setMode("jd-fit")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                mode === "jd-fit"
                  ? "bg-[var(--obsidian-text)] text-[var(--obsidian)]"
                  : "text-[var(--obsidian-muted)] hover:text-[var(--obsidian-text)]"
              }`}
            >
              Match a JD
            </button>
            <button
              id="ai-tab-qa"
              type="button"
              role="tab"
              aria-selected={mode === "qa"}
              onClick={() => setMode("qa")}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                mode === "qa"
                  ? "bg-[var(--obsidian-text)] text-[var(--obsidian)]"
                  : "text-[var(--obsidian-muted)] hover:text-[var(--obsidian-text)]"
              }`}
            >
              Ask a Question
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="ai-try-sample-jd"
              type="button"
              disabled={loading}
              onClick={handleTrySampleJd}
              className="font-mono text-[11px] text-[var(--obsidian-accent)] transition hover:underline disabled:opacity-50"
            >
              Try sample JD →
            </button>
            {messages.length > 0 && (
              <button
                id="ai-reset-chat"
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--obsidian-muted)] transition hover:text-[var(--obsidian-text)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Conversation Output */}
        {messages.length > 0 && (
          <div
            className="mt-4 max-h-[380px] space-y-3 overflow-y-auto pr-1"
            aria-live="polite"
            aria-label="Briefing conversation"
          >
            {messages.map((msg) =>
              msg.role === "user" ? (
                <div
                  key={msg.id}
                  className="ml-auto max-w-[92%] rounded-xl border border-[var(--obsidian-border)] bg-[var(--obsidian-surface)] px-3.5 py-2.5 text-xs text-[var(--obsidian-text)]"
                >
                  <p className="font-mono text-[10px] tracking-wider text-[var(--obsidian-muted)] uppercase">
                    {msg.mode === "jd-fit" ? "Submitted JD" : "Question"}
                  </p>
                  <p className="mt-1 line-clamp-4 whitespace-pre-wrap leading-relaxed text-[#e6e3db]">
                    {msg.content}
                  </p>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="rounded-xl border border-[var(--obsidian-border)] bg-[#15171b] p-4"
                >
                  <FormattedAnswer content={msg.content} />

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-3.5 border-t border-[var(--obsidian-border)] pt-3">
                      <p className="font-mono text-[10px] tracking-wider text-[var(--obsidian-muted)] uppercase">
                        Sources
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.citations.map((cite) =>
                          cite.external ? (
                            <a
                              key={cite.href}
                              href={cite.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[var(--obsidian-border)] bg-[var(--obsidian)] px-2 py-1 text-[11px] font-medium text-[#dedbd3] transition hover:border-[var(--obsidian-accent)] hover:text-[var(--obsidian-accent)]"
                            >
                              {cite.label}
                              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden />
                            </a>
                          ) : (
                            <Link
                              key={cite.href}
                              href={cite.href}
                              className="inline-flex items-center gap-1 rounded-md border border-[var(--obsidian-border)] bg-[var(--obsidian)] px-2 py-1 text-[11px] font-medium text-[#dedbd3] transition hover:border-[var(--obsidian-accent)] hover:text-[var(--obsidian-accent)]"
                            >
                              {cite.label}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--obsidian-border)] pt-2.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => handleCopyAnswer(msg)}
                      className="inline-flex items-center gap-1.5 font-mono text-[var(--obsidian-muted)] transition hover:text-[var(--obsidian-text)]"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden />
                          Copied summary
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden />
                          Copy summary
                        </>
                      )}
                    </button>
                    <Link
                      href="/contact"
                      className="font-medium text-[var(--obsidian-accent)] hover:underline"
                    >
                      Email Charles →
                    </Link>
                  </div>
                </div>
              )
            )}
            <div ref={threadEndRef} />
          </div>
        )}

        {/* Quick Question Chips */}
        {mode === "qa" && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => void submitPrompt(q, "qa")}
                className="rounded-md border border-[var(--obsidian-border)] bg-[var(--obsidian-surface)] px-2.5 py-1 text-left text-[11px] text-[#d6d3cb] transition hover:border-[var(--obsidian-accent)] hover:text-white disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleFormSubmit} className="mt-3.5">
          <label htmlFor="recruiter-ai-input" className="sr-only">
            {mode === "jd-fit"
              ? "Paste a job description or role requirements"
              : "Ask a question about Charles Tsoi"}
          </label>
          <textarea
            ref={inputRef}
            id="recruiter-ai-input"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError("");
            }}
            rows={mode === "jd-fit" ? (messages.length > 0 ? 3 : 4) : 2}
            maxLength={8000}
            placeholder={
              mode === "jd-fit"
                ? "Paste a job description or bullet requirements (e.g., AI Product Owner, Solutions Architect, Technical PM)..."
                : "Ask about Apple, AAHK, Solace, LungLens, GitHub repos, or Medium essays..."
            }
            className="w-full resize-y rounded-xl border border-[var(--obsidian-border)] bg-[#0c0d0f] px-3.5 py-3 text-sm text-[var(--obsidian-text)] placeholder:text-[#78756e] outline-none transition focus:border-[var(--obsidian-accent)]"
          />

          {error && (
            <p
              role="alert"
              className="mt-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-200"
            >
              {error}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] text-[var(--obsidian-muted)]">
              Zero fabrication · verified citations only
            </p>
            <button
              id="recruiter-ai-submit"
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--obsidian-text)] px-4 py-2 text-xs font-semibold text-[var(--obsidian)] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  Analyzing…
                </>
              ) : (
                <>
                  {mode === "jd-fit" ? "Assess Role Fit" : "Ask Assistant"}
                  <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
}
