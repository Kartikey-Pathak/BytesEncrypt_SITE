"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CloudUploadIcon,
  CodeIcon,
  Image01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import {
  getIframePreviewUrl,
  getVideoPreviewUrl,
  slugifyTitle,
} from "@/lib/embedPreview";

const CONTENT_TYPES = [
  {
    id: "image",
    title: "Image Blog",
    description: "Upload optimized imagery via Cloudinary with alt text.",
    icon: Image01Icon,
  },
  {
    id: "video",
    title: "Video Blog",
    description: "Embed responsive YouTube, Vimeo, or Loom videos.",
    icon: Video01Icon,
  },
  {
    id: "iframe",
    title: "iframe Blog",
    description: "Embed interactive content from allowlisted domains.",
    icon: CodeIcon,
  },
];

export default function BlogEditor({
  initialBlog = null,
  allowedIframeDomains = [],
  cloudinaryConfigured = false,
  onSaved,
  onCancel,
  onUnauthorized,
}) {
  const isEditing = Boolean(initialBlog?.id);

  const [title, setTitle] = useState(initialBlog?.title || "");
  const [slug, setSlug] = useState(initialBlog?.slug || "");
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [shortDescription, setShortDescription] = useState(
    initialBlog?.shortDescription || ""
  );
  const [description, setDescription] = useState(
    initialBlog?.description || ""
  );
  const [contentType, setContentType] = useState(
    initialBlog?.contentType || "image"
  );

  // Media fields
  const [imageUrl, setImageUrl] = useState(initialBlog?.imageUrl || "");
  const [imageAlt, setImageAlt] = useState(initialBlog?.imageAlt || "");
  const [cloudinaryPublicId, setCloudinaryPublicId] = useState(
    initialBlog?.cloudinaryPublicId || ""
  );
  const [videoUrl, setVideoUrl] = useState(initialBlog?.videoUrl || "");
  const [iframeUrl, setIframeUrl] = useState(initialBlog?.iframeUrl || "");

  // UI states
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [savingAction, setSavingAction] = useState(null); // "draft" | "published" | null
  const [formError, setFormError] = useState("");

  const handleTitleChange = (val) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugifyTitle(val));
    }
  };

  const handleImageFile = async (file) => {
    if (!file) return;
    setUploadError("");

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowed.includes(file.type)) {
      setUploadError(
        "Unsupported image format. Please choose a JPEG, PNG, WebP, or AVIF file."
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image size must be 5 MB or less.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
        },
        body: formData,
      });

      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUploadError(data.error || "Failed to upload image to Cloudinary.");
        return;
      }

      setImageUrl(data.imageUrl);
      setCloudinaryPublicId(data.cloudinaryPublicId || "");
      if (!imageAlt) {
        setImageAlt(title || file.name.replace(/\.[^.]+$/, ""));
      }
    } catch {
      setUploadError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (targetStatus) => {
    setFormError("");
    setSavingAction(targetStatus);

    try {
      const payload = {
        title,
        slug: slug || slugifyTitle(title),
        shortDescription,
        description,
        contentType,
        imageUrl: contentType === "image" ? imageUrl : null,
        imageAlt: contentType === "image" ? imageAlt : null,
        cloudinaryPublicId:
          contentType === "image" ? cloudinaryPublicId : null,
        videoUrl: contentType === "video" ? videoUrl : null,
        iframeUrl: contentType === "iframe" ? iframeUrl : null,
        status: targetStatus,
      };

      const url = isEditing
        ? `/api/admin/blogs/${initialBlog.id}`
        : "/api/admin/blogs";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        onUnauthorized?.();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(
          data.error || "Could not save blog. Please check all required fields."
        );
        return;
      }

      onSaved?.(
        data.blog,
        isEditing
          ? `Updated "${data.blog.title}" (${data.blog.status}).`
          : `Created "${data.blog.title}" (${data.blog.status}).`
      );
    } catch {
      setFormError("Network error while saving blog.");
    } finally {
      setSavingAction(null);
    }
  };

  const videoPreview =
    contentType === "video" ? getVideoPreviewUrl(videoUrl) : null;
  const iframePreview =
    contentType === "iframe"
      ? getIframePreviewUrl(iframeUrl, allowedIframeDomains)
      : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1F6FE5] font-semibold">
            {isEditing ? "Edit Article" : "New Article"}
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#081C44]">
            {isEditing ? `Editing: ${initialBlog.title}` : "Create New Blog"}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="self-start sm:self-auto rounded-lg border border-[#E6ECF5] bg-white hover:border-[#0B4FF0] px-4 py-2 text-xs font-semibold text-[#081C44] transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6 sm:p-7 space-y-5">
            <div>
              <label
                htmlFor="blog-title"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                Blog Title <span className="text-rose-500">*</span>
              </label>
              <input
                id="blog-title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., Securing Multi-Tenant RAG Pipelines"
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/60 focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
              />
            </div>

            <div>
              <label
                htmlFor="blog-slug"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                URL Slug <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 overflow-hidden focus-within:bg-white focus-within:outline-2 focus-within:outline-[#0B4FF0]">
                <span className="px-3 py-2.5 text-xs font-mono text-[#5D687D] bg-[#F5F8FD] border-r border-[#E6ECF5] shrink-0">
                  /blogs/
                </span>
                <input
                  id="blog-slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(slugifyTitle(e.target.value));
                  }}
                  placeholder="securing-multi-tenant-rag-pipelines"
                  className="w-full bg-transparent px-3 py-2.5 text-sm font-mono text-[#081C44] placeholder:text-[#5D687D]/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="blog-short-desc"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                Short Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="blog-short-desc"
                rows={2}
                required
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Concise 1–2 sentence summary shown on blog cards and SEO metadata."
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/60 focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
              />
            </div>

            <div>
              <label
                htmlFor="blog-content"
                className="block text-xs font-semibold text-[#081C44] mb-1.5"
              >
                Full Description / Content{" "}
                <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="blog-content"
                rows={10}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write the full article content. Separate paragraphs with blank lines."
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] placeholder:text-[#5D687D]/60 focus:bg-white focus:outline-2 focus:outline-[#0B4FF0] leading-relaxed"
              />
            </div>
          </div>

          {/* Content Type Selector Cards */}
          <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="font-display text-base font-bold text-[#081C44]">
                Content Type
              </h3>
              <p className="text-xs text-[#5D687D] mt-0.5">
                Select how primary media is rendered for this post.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {CONTENT_TYPES.map((ct) => {
                const active = contentType === ct.id;
                return (
                  <button
                    key={ct.id}
                    type="button"
                    onClick={() => setContentType(ct.id)}
                    className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#0B4FF0] bg-[#EEF4FE] shadow-[0_10px_25px_-12px_rgba(11,79,240,0.35)]"
                        : "border-[#E6ECF5] bg-[#F5F8FD]/50 hover:border-[#0B4FF0]/40"
                    }`}
                  >
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                        active
                          ? "bg-[#0B4FF0] text-white"
                          : "bg-white text-[#081C44] border border-[#E6ECF5]"
                      }`}
                    >
                      <HugeiconsIcon icon={ct.icon} size={18} strokeWidth={1.8} />
                    </span>
                    <p className="mt-3 font-display text-sm font-bold text-[#081C44]">
                      {ct.title}
                    </p>
                    <p className="mt-1 text-xs text-[#5D687D] leading-relaxed">
                      {ct.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Option A: Image Blog */}
            {contentType === "image" && (
              <div className="pt-2 space-y-4">
                {!cloudinaryConfigured && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
                    Cloudinary environment variables are not configured yet. Set{" "}
                    <code className="font-mono">CLOUDINARY_CLOUD_NAME</code>,{" "}
                    <code className="font-mono">CLOUDINARY_API_KEY</code>, and{" "}
                    <code className="font-mono">CLOUDINARY_API_SECRET</code> to
                    enable direct uploads.
                  </div>
                )}

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleImageFile(file);
                  }}
                  className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                    dragOver
                      ? "border-[#0B4FF0] bg-[#EEF4FE]"
                      : "border-[#CBD7EB] bg-[#F5F8FD]/60"
                  }`}
                >
                  <div className="mx-auto h-11 w-11 rounded-full bg-white border border-[#E6ECF5] flex items-center justify-center text-[#0B4FF0]">
                    <HugeiconsIcon
                      icon={CloudUploadIcon}
                      size={20}
                      strokeWidth={1.8}
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#081C44]">
                    {uploading
                      ? "Uploading to Cloudinary..."
                      : imageUrl
                      ? "Replace uploaded image"
                      : "Drag & drop an image, or click to browse"}
                  </p>
                  <p className="mt-1 text-xs text-[#5D687D]">
                    JPEG, PNG, WebP, or AVIF up to 5 MB
                  </p>
                  <label className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors">
                    <span>{uploading ? "Uploading..." : "Choose File"}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageFile(file);
                      }}
                      className="sr-only"
                    />
                  </label>
                </div>

                {uploadError && (
                  <p className="text-xs text-rose-600 font-medium">
                    {uploadError}
                  </p>
                )}

                {imageUrl && (
                  <div className="space-y-3">
                    <div className="overflow-hidden rounded-xl border border-[#E6ECF5] bg-[#001F54]">
                      <img
                        src={imageUrl}
                        alt={imageAlt || title || "Blog preview"}
                        className="w-full h-auto max-h-80 object-cover"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="blog-image-alt"
                        className="block text-xs font-semibold text-[#081C44] mb-1.5"
                      >
                        Image Alt Text
                      </label>
                      <input
                        id="blog-image-alt"
                        type="text"
                        value={imageAlt}
                        onChange={(e) => setImageAlt(e.target.value)}
                        placeholder="Describe the image for accessibility and SEO"
                        className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Option B: Video Blog */}
            {contentType === "video" && (
              <div className="pt-2 space-y-4">
                <div>
                  <label
                    htmlFor="blog-video-url"
                    className="block text-xs font-semibold text-[#081C44] mb-1.5"
                  >
                    Video URL (YouTube, Vimeo, or Loom){" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="blog-video-url"
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                  />
                  <p className="mt-1.5 text-xs text-[#5D687D]">
                    Only HTTPS URLs from YouTube, Vimeo, and Loom are accepted
                    and converted into safe embed URLs.
                  </p>
                </div>

                {videoUrl && !videoPreview && (
                  <p className="text-xs text-amber-700 font-medium">
                    Enter a valid HTTPS YouTube, Vimeo, or Loom link to preview.
                  </p>
                )}

                {videoPreview && (
                  <div className="overflow-hidden rounded-xl border border-[#E6ECF5] bg-black aspect-video">
                    <iframe
                      src={videoPreview}
                      title={title || "Video preview"}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
            )}

            {/* Option C: iframe Blog */}
            {contentType === "iframe" && (
              <div className="pt-2 space-y-4">
                <div>
                  <label
                    htmlFor="blog-iframe-url"
                    className="block text-xs font-semibold text-[#081C44] mb-1.5"
                  >
                    Embed iframe URL <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="blog-iframe-url"
                    type="url"
                    value={iframeUrl}
                    onChange={(e) => setIframeUrl(e.target.value)}
                    placeholder="https://codepen.io/..."
                    className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/40 px-3.5 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                  />
                  {allowedIframeDomains.length > 0 && (
                    <p className="mt-1.5 text-xs text-[#5D687D]">
                      Allowed domains:{" "}
                      <span className="font-mono text-[#081C44]">
                        {allowedIframeDomains.slice(0, 6).join(", ")}
                        {allowedIframeDomains.length > 6 ? "..." : ""}
                      </span>
                    </p>
                  )}
                </div>

                {iframeUrl && !iframePreview && (
                  <p className="text-xs text-amber-700 font-medium">
                    URL must use HTTPS and belong to an allowed embed domain.
                  </p>
                )}

                {iframePreview && (
                  <div className="overflow-hidden rounded-xl border border-[#E6ECF5] bg-white aspect-video">
                    <iframe
                      src={iframePreview}
                      title={title || "iframe preview"}
                      className="w-full h-full"
                      sandbox="allow-scripts allow-same-origin allow-presentation"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Publish & Metadata Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6 space-y-4">
            <h3 className="font-display text-base font-bold text-[#081C44]">
              Publishing
            </h3>

            <div className="rounded-xl bg-[#F5F8FD] border border-[#E6ECF5] p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[#5D687D]">Current Status</span>
                <span
                  className={`font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-[11px] ${
                    initialBlog?.status === "published"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-[#081C44]"
                  }`}
                >
                  {initialBlog?.status || "draft"}
                </span>
              </div>
              {initialBlog?.createdAt && (
                <div className="flex items-center justify-between">
                  <span className="text-[#5D687D]">Created</span>
                  <span className="text-[#081C44] font-medium">
                    {new Date(initialBlog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
              {initialBlog?.updatedAt && (
                <div className="flex items-center justify-between">
                  <span className="text-[#5D687D]">Updated</span>
                  <span className="text-[#081C44] font-medium">
                    {new Date(initialBlog.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                disabled={Boolean(savingAction) || uploading}
                onClick={() => handleSave("published")}
                className="w-full rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] disabled:opacity-60 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {savingAction === "published"
                  ? "Publishing..."
                  : isEditing
                  ? "Publish Changes"
                  : "Publish"}
              </button>

              <button
                type="button"
                disabled={Boolean(savingAction) || uploading}
                onClick={() => handleSave("draft")}
                className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD] hover:border-[#0B4FF0] disabled:opacity-60 py-2.5 px-4 text-xs sm:text-sm font-semibold text-[#081C44] transition-colors cursor-pointer"
              >
                {savingAction === "draft" ? "Saving Draft..." : "Save Draft"}
              </button>

              <button
                type="button"
                disabled={Boolean(savingAction)}
                onClick={onCancel}
                className="w-full rounded-lg py-2 px-4 text-xs font-medium text-[#5D687D] hover:text-[#081C44] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
