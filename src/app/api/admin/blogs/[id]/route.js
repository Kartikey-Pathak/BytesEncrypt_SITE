import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteCloudinaryImage } from "@/lib/cloudinary";
import {
  deleteBlog,
  getBlogById,
  getBlogBySlug,
  updateBlog,
} from "@/lib/db";
import { validateBlogPayload } from "@/lib/validators";

export async function GET(request, { params }) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
    }

    const blog = await getBlogById(numericId);
    if (!blog) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }

    return NextResponse.json({ blog }, { status: 200 });
  } catch (err) {
    console.error("Get admin blog error:", err);
    return NextResponse.json(
      { error: "Failed to load blog." },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
    }

    const existing = await getBlogById(numericId);
    if (!existing) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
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

    const slugOwner = await getBlogBySlug(validation.data.slug);
    if (slugOwner && slugOwner.id !== numericId) {
      return NextResponse.json(
        { error: `A blog with slug "${validation.data.slug}" already exists.` },
        { status: 409 }
      );
    }

    // Clean up old Cloudinary image if replaced or content type changed
    if (
      existing.cloudinaryPublicId &&
      existing.cloudinaryPublicId !== validation.data.cloudinaryPublicId
    ) {
      await deleteCloudinaryImage(existing.cloudinaryPublicId);
    }

    const updated = await updateBlog(numericId, validation.data);
    return NextResponse.json({ blog: updated }, { status: 200 });
  } catch (err) {
    console.error("Update blog error:", err);
    return NextResponse.json(
      { error: "Failed to update blog." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdmin(request);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { id } = await params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ error: "Invalid blog ID." }, { status: 400 });
    }

    const existing = await getBlogById(numericId);
    if (!existing) {
      return NextResponse.json({ error: "Blog not found." }, { status: 404 });
    }

    if (existing.cloudinaryPublicId) {
      await deleteCloudinaryImage(existing.cloudinaryPublicId);
    }

    await deleteBlog(numericId);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Delete blog error:", err);
    return NextResponse.json(
      { error: "Failed to delete blog." },
      { status: 500 }
    );
  }
}
