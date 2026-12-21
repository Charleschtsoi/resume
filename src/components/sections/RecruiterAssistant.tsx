"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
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
We are looking for a technical product & architecture lead to drive enterprise GenAI and LLM agent adoption across regulated business units.

Responsibilities:
- Own product roadmap and requirements for internal LLM agents and workflow automation
- Define API integration contracts and event-driven messaging patterns across legacy and cloud systems
- Lead vendor technical due diligence (Microsoft ecosystem, security, scalability)
- Partner closely with engineering teams and senior stakeholders across APAC (English & Cantonese)

Preferred:
- Track record shipping AI/ML or mobile products in production
- Hands-on familiarity with Python, modern web/mobile stacks, and Agile/Scrum (PMP / PSPO)`;

const QUICK_QUESTIONS = [
  "What AI systems has Charles shipped in production?",
  "Walk through his Solace & enterprise architecture work",
  "Which GitHub repos show hands-on code?",
  "What has he written on Medium about AI agents?",
];

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[var(--apple-black)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic text-[var(--apple-black)]/80">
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
            className="text-[var(--apple-blue)] underline-offset-2 hover:underline break-all"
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
            className="flex gap-2 text-sm leading-relaxed text-[var(--apple-black)]/85"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--apple-blue)]" aria-hidden />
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
          className="mt-4 first:mt-0 text-xs font-semibold tracking-wide text-[var(--apple-blue)] uppercase"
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
          className="mt-4 first:mt-0 text-sm font-semibold text-[var(--apple-black)]"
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
        className="mt-2 first:mt-0 text-sm leading-relaxed text-[var(--apple-black)]/90"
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
      // After a real JD fit analysis, switch convenience mode to follow-up Q&A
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

  const engineBadge =
    providerMode === "openai"
      ? "OpenAI + Live Grounding"
      : providerMode === "gemini"
        ? "Gemini + Live Grounding"
        : "Grounded Retrieval Engine";

  return (
    <section
      id="recruiter-ai"
      aria-labelledby="recruiter-ai-heading"
      className="print:hidden mt-10 scroll-mt-24"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="recruiter-ai-heading"
          className="text-xs font-medium tracking-wide text-[var(--apple-blue)] uppercase"
        >
          Recruiter AI Assistant
        </h2>
        <p className="text-xs text-muted-foreground">
          {meta
            ? `Grounded in Resume (${meta.experienceCount} roles) · GitHub (${meta.githubRepoCount} repos) · Medium (${meta.mediumArticleCount} essays)`
            : "Grounded in Resume · Live GitHub · Medium"}
        </p>
      </div>

      <div className="mt-3 rounded-2xl border border-border/80 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--apple-black)]">
              <Sparkles className="h-4 w-4 text-[var(--apple-blue)]" aria-hidden />
              Paste a job description — check fit in seconds
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Evaluates role requirements directly against Charles&apos;s resume,
              live GitHub repositories, and Medium technical essays—with honest
              scope notes and clickable proof.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-[var(--apple-gray-100)] px-3 py-1 text-[11px] font-medium text-muted-foreground">
            {engineBadge}
          </span>
        </div>

        {/* Mode Tabs */}
        <div
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3"
          role="tablist"
          aria-label="Assistant mode"
        >
          <div className="inline-flex rounded-full border border-border bg-[var(--apple-gray-100)] p-0.5">
            <button
              id="ai-tab-jd"
              type="button"
              role="tab"
              aria-selected={mode === "jd-fit"}
              onClick={() => setMode("jd-fit")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                mode === "jd-fit"
                  ? "bg-white text-[var(--apple-black)] shadow-xs"
                  : "text-muted-foreground hover:text-[var(--apple-black)]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden />
              Match a Job Description
            </button>
            <button
              id="ai-tab-qa"
              type="button"
              role="tab"
              aria-selected={mode === "qa"}
              onClick={() => setMode("qa")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                mode === "qa"
                  ? "bg-white text-[var(--apple-black)] shadow-xs"
                  : "text-muted-foreground hover:text-[var(--apple-black)]"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden />
              Ask a Question
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="ai-try-sample-jd"
              type="button"
              disabled={loading}
              onClick={handleTrySampleJd}
              className="text-xs font-medium text-[var(--apple-blue)] hover:underline disabled:opacity-50"
            >
              Try sample JD →
            </button>
            {messages.length > 0 && (
              <button
                id="ai-reset-chat"
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-[var(--apple-black)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden />
                New check
              </button>
            )}
          </div>
        </div>

        {/* Conversation Thread */}
        {messages.length > 0 && (
          <div
            className="mt-5 space-y-4"
            aria-live="polite"
            aria-label="Assistant conversation"
          >
            {messages.map((msg) =>
              msg.role === "user" ? (
                <div
                  key={msg.id}
                  className="ml-auto max-w-[92%] rounded-2xl bg-[var(--apple-gray-100)] px-4 py-3 text-sm text-[var(--apple-black)]"
                >
                  <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                    {msg.mode === "jd-fit" ? "Job Description Submitted" : "Question"}
                  </p>
                  <p className="mt-1 line-clamp-5 whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </p>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="rounded-2xl border border-border/90 bg-[var(--apple-gray-100)]/45 p-5"
                >
                  <FormattedAnswer content={msg.content} />

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-4 border-t border-border pt-3">
                      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        Verified sources
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {msg.citations.map((cite) =>
                          cite.external ? (
                            <a
                              key={cite.href}
                              href={cite.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-[var(--apple-black)]/85 transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-blue)]"
                            >
                              {cite.label}
                              <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden />
                            </a>
                          ) : (
                            <Link
                              key={cite.href}
                              href={cite.href}
                              className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-xs font-medium text-[var(--apple-black)]/85 transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-blue)]"
                            >
                              {cite.label}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                    <button
                      type="button"
                      onClick={() => handleCopyAnswer(msg)}
                      className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition hover:text-[var(--apple-black)]"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
                          Copied summary
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden />
                          Copy summary for notes
                        </>
                      )}
                    </button>
                    <Link
                      href="/contact"
                      className="font-medium text-[var(--apple-blue)] hover:underline"
                    >
                      Interested? Contact Charles →
                    </Link>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* Quick Question Chips */}
        {mode === "qa" && (
          <div className="mt-4 flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => void submitPrompt(q, "qa")}
                className="rounded-full border border-border bg-[var(--apple-gray-100)] px-3 py-1.5 text-left text-xs text-[var(--apple-black)]/85 transition hover:border-[var(--apple-blue)] hover:bg-white hover:text-[var(--apple-blue)] disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleFormSubmit} className="mt-4">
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
            rows={mode === "jd-fit" ? 4 : 2}
            maxLength={8000}
            placeholder={
              mode === "jd-fit"
                ? "Paste a job description or key role requirements (e.g., AI Product Owner, Solutions Architect, Technical PM)..."
                : "Ask a follow-up question about Charles's experience, GitHub projects, or Medium essays..."
            }
            className="w-full resize-y rounded-xl border border-border bg-[var(--apple-gray-100)]/40 px-4 py-3 text-sm text-[var(--apple-black)] placeholder:text-muted-foreground outline-none transition focus:border-[var(--apple-blue)] focus:bg-white focus:ring-1 focus:ring-[var(--apple-blue)]"
          />

          {error && (
            <p
              role="alert"
              className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700"
            >
              {error}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              {mode === "jd-fit"
                ? "Matches requirements against Resume, GitHub repos, and Medium essays — never fabricates experience."
                : "Press button to ask; paste a long JD anytime to run a full fit analysis."}
            </p>
            <button
              id="recruiter-ai-submit"
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--apple-blue)] px-5 py-2 text-xs font-medium text-white transition hover:bg-[var(--apple-blue-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  Analyzing…
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" aria-hidden />
                  {mode === "jd-fit" ? "Assess Role Fit" : "Ask Assistant"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
