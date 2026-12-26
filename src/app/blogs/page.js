import { Suspense } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CodeIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { listPublishedBlogs } from "@/lib/db";

export const metadata = {
  title: "Blogs | Bytes Encrypt",
  description:
    "Security research, offensive testing notes, software engineering articles, and live-lab insights from Bytes Encrypt.",
  alternates: {
    canonical: "https://bytes-encrypt-site.vercel.app/blogs",
  },
  openGraph: {
    title: "Blogs | Bytes Encrypt",
    description:
      "Security research, offensive testing notes, software engineering articles, and live-lab insights from Bytes Encrypt.",
    url: "https://bytes-encrypt-site.vercel.app/blogs",
    type: "website",
  },
};

async function PublishedBlogsList() {
  const { blogs } = await listPublishedBlogs({ page: 1, limit: 24 });

  if (!blogs.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
            Blogs Coming Soon
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed max-w-xl mx-auto">
            We are preparing practical write-ups from our offensive security
            engagements, threat-modeled builds, and live-lab training sessions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services/cyber-security"
              className="inline-flex items-center justify-center rounded-lg bg-[#1F6FE5] hover:bg-[#1A5FCB] px-6 py-3 text-[13px] font-medium text-white transition-colors"
            >
              Explore Services
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-[#E6ECF5] bg-white hover:border-[#0B4FF0] px-6 py-3 text-[13px] font-medium text-[#081C44] transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#4338CA] via-[#0B4FF0] to-[#0D9488] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_-8px_rgba(11,79,240,0.45)] mb-3">
          Research &amp; Engineering Notes
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.14]">
          Latest from Bytes Encrypt
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.slug}`}
            className="group rounded-2xl border border-[#E6ECF5] bg-white overflow-hidden shadow-[0_14px_35px_-15px_rgba(15,23,42,0.08)] hover:border-[#0B4FF0] hover:-translate-y-1 hover:shadow-[0_22px_45px_-16px_rgba(11,79,240,0.2)] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Media Header */}
              <div className="relative h-52 bg-[#001F54] overflow-hidden border-b border-[#E6ECF5]">
                {blog.contentType === "image" && blog.imageUrl ? (
                  <img
                    src={blog.imageUrl}
                    alt={blog.imageAlt || blog.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white px-6 text-center bg-gradient-to-br from-[#001F54] to-[#0B4FF0]">
                    <span className="h-12 w-12 rounded-full bg-white/15 flex items-center justify-center">
                      <HugeiconsIcon
                        icon={
                          blog.contentType === "video" ? Video01Icon : CodeIcon
                        }
                        size={22}
                        strokeWidth={1.8}
                      />
                    </span>
                    <span className="text-xs font-mono uppercase tracking-[0.14em] text-blue-100">
                      {blog.contentType === "video"
                        ? "Video Briefing"
                        : "Interactive Embed"}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono uppercase tracking-wider font-semibold text-[#1F6FE5]">
                    {blog.contentType}
                  </span>
                  <time
                    dateTime={blog.createdAt}
                    className="text-[#5D687D] font-medium"
                  >
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>

                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#081C44] group-hover:text-[#0B4FF0] transition-colors leading-snug">
                  {blog.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#5D687D] leading-relaxed line-clamp-3">
                  {blog.shortDescription}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#0B4FF0]">
              <span>Read Article</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function BlogsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#081C44]">
      <Navbar />

      <main className="flex-1">
        <ServiceBanner
          title="Blogs"
          breadcrumbLabel="Blogs"
          imageSrc="/why-choose-office.jpg"
          imageAlt="Bytes Encrypt security research and engineering workspace"
        />

        <section className="bg-white py-16 sm:py-20 border-b border-[#E6ECF5]">
          <Suspense
            fallback={
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 text-sm text-[#5D687D]">
                Loading published articles...
              </div>
            }
          >
            <PublishedBlogsList />
          </Suspense>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
