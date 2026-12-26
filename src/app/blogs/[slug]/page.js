import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Book02Icon,
  Clock01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ArticleBody, {
  parseArticleMarkdown,
} from "@/components/blogs/ArticleBody";
import { getPublishedBlogBySlug, listPublishedBlogs } from "@/lib/db";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | Bytes Encrypt",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `https://bytes-encrypt-site.vercel.app/blogs/${blog.slug}`;
  const seoTitle = blog.seoTitle || `${blog.title} | Blogs | Bytes Encrypt`;
  const seoDesc = blog.metaDescription || blog.shortDescription;
  const keywords = [
    blog.primaryKeyword,
    ...(blog.secondaryKeywords
      ? blog.secondaryKeywords.split(",").map((k) => k.trim())
      : []),
    ...(blog.tags ? blog.tags.split(",").map((t) => t.trim()) : []),
  ].filter(Boolean);

  const imageUrl =
    blog.contentType === "image" && blog.imageUrl
      ? blog.imageUrl.startsWith("http")
        ? blog.imageUrl
        : `https://bytes-encrypt-site.vercel.app${blog.imageUrl}`
      : undefined;

  return {
    title: seoTitle,
    description: seoDesc,
    keywords: keywords.length ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: canonicalUrl,
      type: "article",
      publishedTime: blog.createdAt,
      modifiedTime: blog.updatedAt,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: blog.imageAlt || blog.title,
            },
          ]
        : undefined,
    },
  };
}

async function BlogDetailContent({ params }) {
  const { slug } = await params;
  const blog = await getPublishedBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const { blogs: allPublished } = await listPublishedBlogs({
    page: 1,
    limit: 6,
  });
  const relatedBlogs = allPublished
    .filter((b) => b.slug !== blog.slug)
    .slice(0, 3);

  const { blocks, toc, faqs, readingMinutes } = parseArticleMarkdown(
    blog.description
  );

  const tags = blog.tags
    ? blog.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const canonicalUrl = `https://bytes-encrypt-site.vercel.app/blogs/${blog.slug}`;
  const fullImageUrl =
    blog.contentType === "image" && blog.imageUrl
      ? blog.imageUrl.startsWith("http")
        ? blog.imageUrl
        : `https://bytes-encrypt-site.vercel.app${blog.imageUrl}`
      : undefined;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.metaDescription || blog.shortDescription,
    image: fullImageUrl ? [fullImageUrl] : undefined,
    datePublished: blog.createdAt,
    dateModified: blog.updatedAt,
    author: {
      "@type": "Organization",
      name: "Bytes Encrypt Security Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Bytes Encrypt",
      url: "https://bytes-encrypt-site.vercel.app",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    keywords: tags.join(", ") || undefined,
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Editorial Article Hero */}
      <section className="relative bg-[#12151B] text-white overflow-hidden">
        <img
          src={
            blog.contentType === "image" && blog.imageUrl
              ? blog.imageUrl
              : "/why-choose-office.jpg"
          }
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-40 select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D0F14]/75 via-[#12151B]/70 to-[#14171F]/85"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-zinc-300"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-zinc-400">
              &gt;
            </span>
            <Link href="/blogs" className="hover:text-white transition-colors">
              Blogs
            </Link>
            <span aria-hidden="true" className="text-zinc-400">
              &gt;
            </span>
            <span className="text-white font-semibold line-clamp-1">
              {blog.title}
            </span>
          </nav>

          {/* Main Title & Short Description */}
          <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.14] text-white">
            {blog.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            {blog.shortDescription}
          </p>

          {/* Author, Published Date, Reading Time */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-blue-100">
            <span className="inline-flex items-center gap-2 font-medium text-white">
              <HugeiconsIcon icon={Shield01Icon} size={15} strokeWidth={1.8} />
              <span>By Bytes Encrypt Security Team</span>
            </span>
            <time dateTime={blog.createdAt}>
              {new Date(blog.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="inline-flex items-center gap-1.5">
              <HugeiconsIcon icon={Clock01Icon} size={15} strokeWidth={1.8} />
              <span>{readingMinutes} min read</span>
            </span>
          </div>
        </div>
      </section>

      {/* Featured Media + Two-Column Article + Sticky TOC */}
      <article className="bg-white py-12 sm:py-16 border-b border-[#E6ECF5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Media */}
          <div className="mb-10 sm:mb-12">
            {blog.contentType === "image" && blog.imageUrl && (
              <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-[#001F54] shadow-[0_18px_45px_-15px_rgba(8,28,68,0.14)]">
                <img
                  src={blog.imageUrl}
                  alt={blog.imageAlt || blog.title}
                  className="w-full h-auto max-h-[520px] object-cover"
                />
              </div>
            )}

            {blog.contentType === "video" && blog.videoUrl && (
              <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-black aspect-video shadow-[0_18px_45px_-15px_rgba(8,28,68,0.14)]">
                <iframe
                  src={blog.videoUrl}
                  title={blog.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="no-referrer"
                  allowFullScreen
                />
              </div>
            )}

            {blog.contentType === "iframe" && blog.iframeUrl && (
              <div className="overflow-hidden rounded-2xl border border-[#E6ECF5] bg-white aspect-video shadow-[0_18px_45px_-15px_rgba(8,28,68,0.14)]">
                <iframe
                  src={blog.iframeUrl}
                  title={blog.title}
                  className="w-full h-full"
                  sandbox="allow-scripts allow-same-origin allow-presentation"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Article Body */}
            <div className="lg:col-span-8">
              <ArticleBody blocks={blocks} />

              {tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-[#E6ECF5] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#081C44] mr-1">
                    Topics:
                  </span>
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E6ECF5] bg-[#F5F8FD] px-3 py-1 text-xs font-medium text-[#081C44]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FE5] hover:underline"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    size={16}
                    strokeWidth={1.8}
                  />
                  <span>Back to All Blogs</span>
                </Link>
              </div>
            </div>

            {/* Sticky Table of Contents & Bytes Encrypt Service Promotion */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {toc.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] p-6"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[#081C44] mb-4">
                    <HugeiconsIcon
                      icon={Book02Icon}
                      size={16}
                      strokeWidth={1.9}
                      className="text-[#0B4FF0]"
                    />
                    <span>Table of Contents</span>
                  </div>
                  <ol className="space-y-2.5">
                    {toc.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex items-baseline gap-2 text-xs sm:text-[13px] text-[#5D687D] hover:text-[#0B4FF0] transition-colors leading-snug"
                        >
                          <span className="font-mono font-semibold text-[#1F6FE5] shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{item.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Service Promotion Card */}
              <div className="rounded-2xl bg-[#001F54] p-6 text-white space-y-4">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  Bytes Encrypt Services
                </span>
                <h3 className="font-display text-lg font-bold leading-snug">
                  Need help securing your systems or training your team?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Explore our offensive security testing, AI penetration
                  testing, secure software development, and live-lab awareness
                  programs.
                </p>
                <div className="space-y-2 pt-1">
                  <Link
                    href="/services/cyber-security"
                    className="flex items-center justify-between rounded-lg bg-[#0E2F6B] hover:bg-[#1F6FE5] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Cyber Security Services</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/software-development"
                    className="flex items-center justify-between rounded-lg bg-[#0E2F6B] hover:bg-[#1F6FE5] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Software Development</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                  </Link>
                  <Link
                    href="/training"
                    className="flex items-center justify-between rounded-lg bg-[#0E2F6B] hover:bg-[#1F6FE5] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Training Programs</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Blog Posts */}
      {relatedBlogs.length > 0 && (
        <section className="bg-[#F5F8FD] py-16 border-b border-[#E6ECF5]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#081C44] mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedBlogs.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blogs/${rel.slug}`}
                  className="group rounded-2xl border border-[#E6ECF5] bg-white overflow-hidden hover:border-[#0B4FF0] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {rel.contentType === "image" && rel.imageUrl && (
                      <div className="h-44 overflow-hidden bg-[#001F54] border-b border-[#E6ECF5]">
                        <img
                          src={rel.imageUrl}
                          alt={rel.imageAlt || rel.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <time
                        dateTime={rel.createdAt}
                        className="text-xs text-[#5D687D]"
                      >
                        {new Date(rel.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-bold text-[#081C44] group-hover:text-[#0B4FF0] transition-colors leading-snug">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-[#5D687D] line-clamp-2 leading-relaxed">
                        {rel.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 flex items-center gap-1.5 text-xs font-semibold text-[#0B4FF0]">
                    <span>Read More</span>
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      size={14}
                      strokeWidth={2}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default function BlogDetailPage({ params }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      <Suspense
        fallback={<div className="h-20 border-b border-slate-100 bg-white" />}
      >
        <Navbar />
      </Suspense>

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm text-[#5D687D]">
              Loading article...
            </div>
          }
        >
          <BlogDetailContent params={params} />
        </Suspense>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
