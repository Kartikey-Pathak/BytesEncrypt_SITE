import { NextResponse } from "next/server";
import { listPublishedBlogs } from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") || "1");
    const limit = Number(searchParams.get("limit") || "12");

    const data = await listPublishedBlogs({ page, limit });
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    if (err?.digest === "NEXT_PRERENDER_INTERRUPTED") throw err;
    console.error("Public blogs list error:", err);
    return NextResponse.json(
      { error: "Failed to fetch published blogs." },
      { status: 500 }
    );
  }
}
