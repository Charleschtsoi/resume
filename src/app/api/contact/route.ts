import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/content/resume";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Direct email delivery is not configured yet. Please email ${profile.email} directly.`,
      },
      { status: 503 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept honeypot bot submissions
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ message: "Message received." }, { status: 200 });
  }

  const name = asTrimmedString(body.name, 100);
  const email = asTrimmedString(body.email, 200);
  const subject = asTrimmedString(body.subject, 200);
  const message = asTrimmedString(body.message, 5000);

  if (!name || !email || !subject || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email, subject, and message." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [profile.email],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to deliver message right now. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Message sent." }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to deliver message right now. Please email directly." },
      { status: 500 }
    );
  }
}
