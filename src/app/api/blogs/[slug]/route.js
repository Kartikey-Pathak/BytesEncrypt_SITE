import { NextResponse } from "next/server";
import { getPublishedBlogBySlug } from "@/lib/db";

export async function GET(_request, { params }) {
  try {
    const { slug } = await params;
    if (!slug) {
      return NextResponse.json({ error: "Slug is required." }, { status: 400 });
    }

    const blog = await getPublishedBlogBySlug(slug);
    if (!blog) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }

    return NextResponse.json({ blog }, { status: 200 });
  } catch (err) {
    console.error("Public blog detail error:", err);
    return NextResponse.json(
      { error: "Failed to fetch blog." },
      { status: 500 }
    );
  }
}
