"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type ContactFormProps = {
  recipientEmail: string;
  emailApiEnabled: boolean;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({
  recipientEmail,
  emailApiEnabled,
}: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  function updateField(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  async function copyRecipientEmail() {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${recipientEmail}`;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus("error");
      setErrorMessage("Please complete your name, email, subject, and message.");
      return;
    }

    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!emailApiEnabled) {
      const composedBody = `Hi Charles,\n\n${message}\n\nBest,\n${name}\n${email}`;
      const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(composedBody)}`;
      window.location.href = mailtoUrl;
      setStatus("success");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setFormData(initialFormData);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email directly."
      );
    }
  }

  const inputClassName =
    "mt-1.5 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-[var(--apple-black)] placeholder:text-muted-foreground outline-none transition focus:border-[var(--apple-blue)] focus:ring-1 focus:ring-[var(--apple-blue)]";

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border/80 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] md:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="section-label">
          {emailApiEnabled ? "Send a message" : "Compose email"}
        </p>
        <button
          id="contact-copy-email"
          type="button"
          onClick={copyRecipientEmail}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition hover:border-[var(--apple-blue)] hover:text-[var(--apple-black)]"
        >
          {copiedEmail ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden />
              Copy {recipientEmail}
            </>
          )}
        </button>
      </div>

      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </label>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-muted-foreground">
          Name
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Your name"
            className={inputClassName}
            aria-required="true"
          />
        </label>

        <label className="block text-sm text-muted-foreground">
          Email
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@company.com"
            className={inputClassName}
            aria-required="true"
          />
        </label>
      </div>

      <label className="mt-4 block text-sm text-muted-foreground">
        Subject
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          maxLength={200}
          value={formData.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          placeholder="Interview, role, or collaboration"
          className={inputClassName}
          aria-required="true"
        />
      </label>

      <label className="mt-4 block text-sm text-muted-foreground">
        Message
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Share context about the role, team, or problem..."
          className={`${inputClassName} resize-y`}
          aria-required="true"
        />
      </label>

      {status === "success" && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {emailApiEnabled
            ? "Message sent. I'll get back to you soon."
            : `Email draft opened for ${recipientEmail}. If your mail client did not launch, copy the address above.`}
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          id="contact-submit"
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--apple-blue)] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[var(--apple-blue-hover)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Mail className="h-4 w-4" aria-hidden />
          {status === "loading"
            ? "Sending…"
            : emailApiEnabled
              ? "Send message"
              : "Open email draft"}
        </button>
        {!emailApiEnabled && (
          <p className="text-xs text-muted-foreground">
            Opens your default mail app pre-addressed to {recipientEmail}.
          </p>
        )}
      </div>
    </form>
  );
}
