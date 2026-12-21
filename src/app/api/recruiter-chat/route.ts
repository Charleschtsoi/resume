import { NextResponse } from "next/server";
import { getKnowledgeSnapshot } from "@/lib/knowledge";
import {
  answerRecruiterQuery,
  detectConfiguredProvider,
  type ChatHistoryItem,
  type ChatMode,
} from "@/lib/recruiter-ai";

const MAX_INPUT_CHARS = 8000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 25;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((t) => t > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export async function GET() {
  try {
    const snapshot = await getKnowledgeSnapshot();
    return NextResponse.json(
      {
        providerMode: detectConfiguredProvider(),
        knowledgeMeta: snapshot.meta,
      },
      {
        headers: {
          "Cache-Control": "s-maxage=600, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        providerMode: detectConfiguredProvider(),
        knowledgeMeta: null,
      },
      { status: 200 }
    );
  }
}

type PostBody = {
  mode?: unknown;
  input?: unknown;
  history?: unknown;
};

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          "Too many requests in a short period. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body: PostBody;
  try {
    body = (await request.json()) as PostBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const rawInput = typeof body.input === "string" ? body.input.trim() : "";
  if (!rawInput) {
    return NextResponse.json(
      { error: "Please paste a job description or enter a question." },
      { status: 400 }
    );
  }

  if (rawInput.length > MAX_INPUT_CHARS) {
    return NextResponse.json(
      {
        error: `Input is too long (${rawInput.length} chars). Please keep it under ${MAX_INPUT_CHARS} characters.`,
      },
      { status: 400 }
    );
  }

  const mode: ChatMode = body.mode === "qa" ? "qa" : "jd-fit";

  const history: ChatHistoryItem[] = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is ChatHistoryItem =>
            Boolean(item) &&
            typeof item === "object" &&
            ((item as ChatHistoryItem).role === "user" ||
              (item as ChatHistoryItem).role === "assistant") &&
            typeof (item as ChatHistoryItem).content === "string"
        )
        .slice(-6)
        .map((item) => ({
          role: item.role,
          content: item.content.slice(0, 1500),
        }))
    : [];

  try {
    const snapshot = await getKnowledgeSnapshot();
    const result = await answerRecruiterQuery({
      mode,
      input: rawInput,
      history,
      snapshot,
    });

    return NextResponse.json({
      ...result,
      knowledgeMeta: snapshot.meta,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
