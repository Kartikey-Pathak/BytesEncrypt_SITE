"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Cancel01Icon,
  CodeIcon,
  Delete02Icon,
  Edit02Icon,
  Home01Icon,
  Image01Icon,
  Logout01Icon,
  Menu01Icon,
  News01Icon,
  Search01Icon,
  Settings01Icon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import BlogEditor from "./BlogEditor";

const SIDEBAR_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: Home01Icon },
  { id: "create", label: "Add New Blog", icon: Add01Icon },
  { id: "blogs", label: "All Blogs", icon: News01Icon },
  { id: "settings", label: "Settings", icon: Settings01Icon },
];

export default function AdminDashboard({
  initialAdmin,
  cloudinaryConfigured = false,
  allowedIframeDomains = [],
}) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("dashboard"); // "dashboard" | "create" | "edit" | "blogs" | "settings"
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [blogs, setBlogs] = useState([]);
  const [stats, setStats] = useState({
    totalBlogs: 0,
    imagePosts: 0,
    videoPosts: 0,
    iframePosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 8,
    total: 0,
    totalPages: 1,
  });

  // Filters
  const [search, setSearch] = useState("");
  const [contentTypeFilter, setContentTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const [loadingList, setLoadingList] = useState(true);
  const [editingBlog, setEditingBlog] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const [notice, setNotice] = useState(null); // { type: "success" | "error", text: string }

  const handleUnauthorized = useCallback(() => {
    router.refresh();
  }, [router]);

  const fetchBlogs = useCallback(async () => {
    setLoadingList(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "8",
      });
      if (search.trim()) params.set("search", search.trim());
      if (contentTypeFilter !== "all")
        params.set("contentType", contentTypeFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);

      const res = await fetch(`/api/admin/blogs?${params.toString()}`, {
        cache: "no-store",
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({
          type: "error",
          text: data.error || "Failed to load blogs.",
        });
        return;
      }

      setBlogs(data.blogs || []);
      if (data.stats) setStats(data.stats);
      if (data.pagination) setPagination(data.pagination);
    } catch {
      setNotice({
        type: "error",
        text: "Network error while fetching blogs.",
      });
    } finally {
      setLoadingList(false);
    }
  }, [page, search, contentTypeFilter, statusFilter, handleUnauthorized]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
        },
      });
    } finally {
      router.refresh();
    }
  };

  const handleStartEdit = async (blogId) => {
    try {
      const res = await fetch(`/api/admin/blogs/${blogId}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.blog) {
        setNotice({
          type: "error",
          text: data.error || "Failed to load blog details.",
        });
        return;
      }
      setEditingBlog(data.blog);
      setActiveTab("edit");
      setMobileMenuOpen(false);
    } catch {
      setNotice({
        type: "error",
        text: "Network error while loading blog.",
      });
    }
  };

  const handleToggleStatus = async (blog) => {
    const nextStatus = blog.status === "published" ? "draft" : "published";
    setTogglingId(blog.id);
    try {
      const res = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({
          title: blog.title,
          slug: blog.slug,
          shortDescription: blog.shortDescription,
          description: blog.description,
          contentType: blog.contentType,
          imageUrl: blog.imageUrl,
          imageAlt: blog.imageAlt,
          cloudinaryPublicId: blog.cloudinaryPublicId,
          videoUrl: blog.videoUrl,
          iframeUrl: blog.iframeUrl,
          status: nextStatus,
        }),
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({
          type: "error",
          text: data.error || "Failed to update publishing status.",
        });
        return;
      }

      setNotice({
        type: "success",
        text: `"${blog.title}" is now ${nextStatus}.`,
      });
      fetchBlogs();
    } catch {
      setNotice({
        type: "error",
        text: "Network error while updating status.",
      });
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs/${deleteTarget.id}`, {
        method: "DELETE",
        headers: {
          "X-Requested-With": "XMLHttpRequest",
        },
      });

      if (res.status === 401) {
        handleUnauthorized();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotice({
          type: "error",
          text: data.error || "Failed to delete blog.",
        });
        return;
      }

      setNotice({
        type: "success",
        text: `Deleted "${deleteTarget.title}".`,
      });
      setDeleteTarget(null);
      fetchBlogs();
    } catch {
      setNotice({
        type: "error",
        text: "Network error while deleting blog.",
      });
    } finally {
      setDeleting(false);
    }
  };

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (id === "create") {
      setEditingBlog(null);
    }
    setActiveTab(id);
  };

  const typeBadge = (type) => {
    if (type === "image")
      return "bg-blue-50 text-[#0B4FF0] border-blue-200/80";
    if (type === "video")
      return "bg-purple-50 text-purple-700 border-purple-200/80";
    return "bg-amber-50 text-amber-800 border-amber-200/80";
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-5">
      <div>
        <Link href="/" className="flex items-center gap-2.5 px-2 pb-6 border-b border-[#E6ECF5]">
          <div className="h-8 w-8 rounded-full overflow-hidden ring-1 ring-slate-900/10 shrink-0">
            <Image
              src="/bytesencrypt_logo.jpg"
              alt="Bytes Encrypt Logo"
              width={32}
              height={32}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="block font-display text-lg font-extrabold tracking-[-0.03em] text-[#081C44] leading-none">
              Bytes Encrypt
            </span>
            <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#1F6FE5] mt-1">
              Admin Console
            </span>
          </div>
        </Link>

        <nav className="mt-6 space-y-1.5" aria-label="Admin sidebar">
          {SIDEBAR_ITEMS.map((item) => {
            const isCurrent =
              activeTab === item.id ||
              (activeTab === "edit" && item.id === "blogs");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-[#0B4FF0] text-white shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)]"
                    : "text-[#081C44] hover:bg-[#F5F8FD] hover:text-[#0B4FF0]"
                }`}
              >
                <HugeiconsIcon icon={item.icon} size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-5 border-t border-[#E6ECF5] space-y-3">
        <div className="rounded-xl bg-[#F5F8FD] border border-[#E6ECF5] px-3.5 py-3">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#5D687D]">
            Signed in as
          </p>
          <p className="text-sm font-bold text-[#081C44] truncate mt-0.5">
            {initialAdmin?.username}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
        >
          <HugeiconsIcon icon={Logout01Icon} size={18} strokeWidth={1.8} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F8FD] text-[#081C44] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#E6ECF5] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-[#081C44]/40 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-64 h-full bg-white border-r border-[#E6ECF5]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close sidebar"
              className="absolute top-4 right-4 h-8 w-8 rounded-lg border border-[#E6ECF5] flex items-center justify-center text-[#081C44]"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.8} />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E6ECF5] h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden h-9 w-9 rounded-lg border border-[#E6ECF5] flex items-center justify-center text-[#081C44]"
            >
              <HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={1.8} />
            </button>
            <h1 className="font-display text-base sm:text-lg font-bold text-[#081C44]">
              {activeTab === "dashboard" && "Dashboard Overview"}
              {activeTab === "create" && "Add New Blog"}
              {activeTab === "edit" && "Edit Blog"}
              {activeTab === "blogs" && "Manage Blogs"}
              {activeTab === "settings" && "Admin Settings"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/blogs"
              target="_blank"
              className="text-xs font-semibold text-[#1F6FE5] hover:underline"
            >
              View Public Blogs &rarr;
            </Link>
            {activeTab !== "create" && (
              <button
                type="button"
                onClick={() => handleNavClick("create")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
                <span>Create New Blog</span>
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {notice && (
            <div
              role="status"
              className={`rounded-xl border px-4 py-3 text-sm flex items-center justify-between gap-4 ${
                notice.type === "error"
                  ? "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-800"
              }`}
            >
              <span>{notice.text}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-xs font-semibold underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Total Blogs",
                    value: stats.totalBlogs,
                    sub: `${stats.publishedPosts} published · ${stats.draftPosts} drafts`,
                    icon: News01Icon,
                  },
                  {
                    label: "Image Posts",
                    value: stats.imagePosts,
                    sub: "Cloudinary-hosted media",
                    icon: Image01Icon,
                  },
                  {
                    label: "Video Posts",
                    value: stats.videoPosts,
                    sub: "Sanitized embed players",
                    icon: Video01Icon,
                  },
                  {
                    label: "iframe Posts",
                    value: stats.iframePosts,
                    sub: "Allowlisted sandbox embeds",
                    icon: CodeIcon,
                  },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-[#E6ECF5] bg-white p-5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#5D687D]">
                        {card.label}
                      </p>
                      <p className="mt-2 font-display text-3xl font-extrabold text-[#081C44]">
                        {card.value}
                      </p>
                      <p className="mt-1 text-[11px] text-[#5D687D]">
                        {card.sub}
                      </p>
                    </div>
                    <span className="h-10 w-10 rounded-xl bg-[#F5F8FD] text-[#0B4FF0] flex items-center justify-center shrink-0">
                      <HugeiconsIcon
                        icon={card.icon}
                        size={20}
                        strokeWidth={1.8}
                      />
                    </span>
                  </div>
                ))}
              </div>

              {/* Recent Blog Posts */}
              <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6ECF5]">
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#081C44]">
                      Recent Blog Posts
                    </h2>
                    <p className="text-xs text-[#5D687D]">
                      Latest articles across Image, Video, and iframe formats.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleNavClick("blogs")}
                      className="rounded-lg border border-[#E6ECF5] bg-[#F5F8FD] hover:border-[#0B4FF0] px-3.5 py-2 text-xs font-semibold text-[#081C44] transition-colors cursor-pointer"
                    >
                      Manage Blogs
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick("create")}
                      className="rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Create New Blog
                    </button>
                  </div>
                </div>

                {loadingList ? (
                  <p className="py-8 text-sm text-[#5D687D] text-center">
                    Loading recent blogs...
                  </p>
                ) : blogs.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <p className="text-sm text-[#5D687D]">
                      No blogs created yet. Publish your first article to see it
                      here.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNavClick("create")}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0B4FF0] hover:bg-[#083EC2] px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <HugeiconsIcon
                        icon={Add01Icon}
                        size={15}
                        strokeWidth={2}
                      />
                      <span>Create New Blog</span>
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-[#E6ECF5]">
                    {blogs.slice(0, 5).map((blog) => (
                      <div
                        key={blog.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${typeBadge(
                                blog.contentType
                              )}`}
                            >
                              {blog.contentType}
                            </span>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                blog.status === "published"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-slate-200 text-[#081C44]"
                              }`}
                            >
                              {blog.status}
                            </span>
                            <span className="text-xs text-[#5D687D]">
                              {new Date(blog.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="mt-1.5 font-display text-sm sm:text-base font-bold text-[#081C44] truncate">
                            {blog.title}
                          </p>
                          <p className="text-xs text-[#5D687D] truncate">
                            /blogs/{blog.slug}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(blog.id)}
                            className="rounded-lg border border-[#E6ECF5] hover:border-[#0B4FF0] px-3 py-1.5 text-xs font-semibold text-[#081C44] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={togglingId === blog.id}
                            onClick={() => handleToggleStatus(blog)}
                            className="rounded-lg border border-[#E6ECF5] hover:border-[#0B4FF0] px-3 py-1.5 text-xs font-semibold text-[#1F6FE5] cursor-pointer"
                          >
                            {blog.status === "published"
                              ? "Unpublish"
                              : "Publish"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2 & 3: CREATE / EDIT BLOG */}
          {(activeTab === "create" || activeTab === "edit") && (
            <BlogEditor
              key={editingBlog?.id || "new"}
              initialBlog={activeTab === "edit" ? editingBlog : null}
              allowedIframeDomains={allowedIframeDomains}
              cloudinaryConfigured={cloudinaryConfigured}
              onUnauthorized={handleUnauthorized}
              onCancel={() => {
                setEditingBlog(null);
                setActiveTab("blogs");
              }}
              onSaved={(_blog, msg) => {
                setEditingBlog(null);
                setNotice({ type: "success", text: msg });
                setActiveTab("blogs");
                fetchBlogs();
              }}
            />
          )}

          {/* TAB 4: ALL BLOGS */}
          {activeTab === "blogs" && (
            <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6 space-y-5">
              {/* Search & Filters */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6 relative">
                  <HugeiconsIcon
                    icon={Search01Icon}
                    size={16}
                    strokeWidth={1.8}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5D687D]"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search blogs by title..."
                    className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/50 pl-10 pr-3.5 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    aria-label="Filter by content type"
                    value={contentTypeFilter}
                    onChange={(e) => {
                      setContentTypeFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/50 px-3 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                  >
                    <option value="all">All Types</option>
                    <option value="image">Image Blog</option>
                    <option value="video">Video Blog</option>
                    <option value="iframe">iframe Blog</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <select
                    aria-label="Filter by publishing status"
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-lg border border-[#E6ECF5] bg-[#F5F8FD]/50 px-3 py-2.5 text-sm text-[#081C44] focus:bg-white focus:outline-2 focus:outline-[#0B4FF0]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Blog List */}
              {loadingList ? (
                <p className="py-10 text-sm text-[#5D687D] text-center">
                  Loading blogs...
                </p>
              ) : blogs.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#5D687D]">
                  No matching blogs found.
                </div>
              ) : (
                <div className="divide-y divide-[#E6ECF5]">
                  {blogs.map((blog) => (
                    <div
                      key={blog.id}
                      className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${typeBadge(
                              blog.contentType
                            )}`}
                          >
                            {blog.contentType}
                          </span>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              blog.status === "published"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-200 text-[#081C44]"
                            }`}
                          >
                            {blog.status}
                          </span>
                          <span className="text-xs text-[#5D687D]">
                            Updated{" "}
                            {new Date(blog.updatedAt).toLocaleDateString()}
                          </span>
                        </div>

                        <h3 className="font-display text-base font-bold text-[#081C44] truncate">
                          {blog.title}
                        </h3>
                        <p className="text-xs text-[#5D687D] line-clamp-1">
                          {blog.shortDescription}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {blog.status === "published" && (
                          <Link
                            href={`/blogs/${blog.slug}`}
                            target="_blank"
                            className="rounded-lg border border-[#E6ECF5] hover:border-[#0B4FF0] px-3 py-1.5 text-xs font-semibold text-[#5D687D] hover:text-[#0B4FF0]"
                          >
                            View
                          </Link>
                        )}
                        <button
                          type="button"
                          disabled={togglingId === blog.id}
                          onClick={() => handleToggleStatus(blog)}
                          className="rounded-lg border border-[#E6ECF5] hover:border-[#0B4FF0] px-3 py-1.5 text-xs font-semibold text-[#1F6FE5] cursor-pointer"
                        >
                          {blog.status === "published"
                            ? "Unpublish"
                            : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartEdit(blog.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E6ECF5] hover:border-[#0B4FF0] px-3 py-1.5 text-xs font-semibold text-[#081C44] cursor-pointer"
                        >
                          <HugeiconsIcon
                            icon={Edit02Icon}
                            size={13}
                            strokeWidth={1.9}
                          />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(blog)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
                        >
                          <HugeiconsIcon
                            icon={Delete02Icon}
                            size={13}
                            strokeWidth={1.9}
                          />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="pt-4 border-t border-[#E6ECF5] flex items-center justify-between text-xs text-[#5D687D]">
                  <span>
                    Page {pagination.page} of {pagination.totalPages} (
                    {pagination.total} total)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={pagination.page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded-lg border border-[#E6ECF5] px-3 py-1.5 font-semibold text-[#081C44] disabled:opacity-40 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={pagination.page >= pagination.totalPages}
                      onClick={() =>
                        setPage((p) => Math.min(pagination.totalPages, p + 1))
                      }
                      className="rounded-lg border border-[#E6ECF5] px-3 py-1.5 font-semibold text-[#081C44] disabled:opacity-40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === "settings" && (
            <div className="rounded-2xl border border-[#E6ECF5] bg-white p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="font-display text-lg font-bold text-[#081C44]">
                  Security &amp; Integration Status
                </h2>
                <p className="text-xs text-[#5D687D] mt-1">
                  Environment configuration summary (secrets are never exposed to
                  the browser).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-[#E6ECF5] bg-[#F5F8FD] p-4 space-y-1">
                  <p className="text-xs font-mono uppercase text-[#5D687D]">
                    Authenticated Admin
                  </p>
                  <p className="font-bold text-[#081C44]">
                    {initialAdmin?.username} ({initialAdmin?.role})
                  </p>
                  <p className="text-xs text-[#5D687D]">
                    JWT HttpOnly cookie · 8-hour expiry · CSRF protected
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6ECF5] bg-[#F5F8FD] p-4 space-y-1">
                  <p className="text-xs font-mono uppercase text-[#5D687D]">
                    Cloudinary Media Uploads
                  </p>
                  <p className="font-bold text-[#081C44]">
                    {cloudinaryConfigured ? "Configured" : "Not Configured"}
                  </p>
                  <p className="text-xs text-[#5D687D]">
                    MIME + magic-byte validation · Max 5 MB · Auto quality &amp;
                    format
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E6ECF5] bg-[#F5F8FD] p-4 space-y-2">
                <p className="text-xs font-mono uppercase text-[#5D687D]">
                  Allowed iframe Embed Domains
                </p>
                <div className="flex flex-wrap gap-2">
                  {allowedIframeDomains.map((domain) => (
                    <span
                      key={domain}
                      className="rounded-full border border-[#E6ECF5] bg-white px-3 py-1 text-xs font-mono text-[#081C44]"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => !deleting && setDeleteTarget(null)}
            className="absolute inset-0 bg-[#081C44]/45 backdrop-blur-xs"
          />
          <div className="relative z-10 max-w-md w-full rounded-2xl border border-[#E6ECF5] bg-white p-6 shadow-2xl space-y-4">
            <h3
              id="delete-modal-title"
              className="font-display text-lg font-bold text-[#081C44]"
            >
              Delete Blog Post?
            </h3>
            <p className="text-sm text-[#5D687D] leading-relaxed">
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-[#081C44]">
                &ldquo;{deleteTarget.title}&rdquo;
              </span>
              ? Any associated Cloudinary image will also be removed.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-[#E6ECF5] px-4 py-2 text-xs font-semibold text-[#081C44] hover:border-[#0B4FF0] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
