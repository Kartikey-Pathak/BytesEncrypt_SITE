import Link from "next/link";
import Navbar from "@/components/Navbar";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Blogs | Bytes Encrypt",
  description:
    "Security research, offensive testing notes, and engineering insights from Bytes Encrypt — coming soon.",
};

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

        <section className="bg-white py-20 sm:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] p-10 sm:p-14 text-center">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
                Blogs Coming Soon
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed max-w-xl mx-auto">
                We are preparing practical write-ups from our offensive
                security engagements, threat-modeled builds, and live-lab
                training sessions.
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
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
