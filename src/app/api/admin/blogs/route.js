import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createBlog, getBlogBySlug, listAdminBlogs } from "@/lib/db";
import { validateBlogPayload } from "@/lib/validators";

export async function GET(request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const contentType = searchParams.get("contentType") || "all";
    const status = searchParams.get("status") || "all";
    const page = Number(searchParams.get("page") || "1");
    const limit = Number(searchParams.get("limit") || "10");

    const data = await listAdminBlogs({
      search,
      contentType,
      status,
      page,
      limit,
    });

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    if (err?.digest === "NEXT_PRERENDER_INTERRUPTED") throw err;
    console.error("Admin list blogs error:", err);
    return NextResponse.json(
      { error: "Failed to load blogs." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const validation = validateBlogPayload(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.errors[0], errors: validation.errors },
        { status: 400 }
      );
    }

    const existing = await getBlogBySlug(validation.data.slug);
    if (existing) {
      return NextResponse.json(
        { error: `A blog with slug "${validation.data.slug}" already exists.` },
        { status: 409 }
      );
    }

    const blog = await createBlog(validation.data);
    return NextResponse.json({ blog }, { status: 201 });
  } catch (err) {
    console.error("Create blog error:", err);
    return NextResponse.json(
      { error: "Failed to create blog." },
      { status: 500 }
    );
  }
}
