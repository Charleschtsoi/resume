import { NextResponse } from "next/server";
import { getMediumPosts } from "@/lib/medium";

export async function GET() {
  try {
    const { posts, source, liveCount, archiveCount } = await getMediumPosts();

    const note =
      source === "graphql"
        ? "Synced via Medium profile stream and merged with site archive."
        : source === "rss"
          ? "Latest stories synced from Medium RSS and merged with site archive."
          : "Showing archived Medium stories.";

    return NextResponse.json(
      {
        posts,
        meta: {
          source,
          liveCount,
          archiveCount,
          totalCount: posts.length,
          note,
        },
      },
      {
        headers: {
          "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to load Medium posts.", posts: [] },
      { status: 500 }
    );
  }
}
