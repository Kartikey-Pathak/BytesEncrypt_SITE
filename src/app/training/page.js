import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ServicePillarView from "@/components/services/shared/ServicePillarView";
import { TRAINING_PROGRAMS } from "@/data/services";

export const metadata = {
  title: "Training Programs | Bytes Encrypt",
  description:
    "Practical, hands-on cybersecurity, digital forensics, ethical hacking, secure coding, AI security, and corporate training programs from Bytes Encrypt.",
};

export default function TrainingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <ServiceBanner
          title="Training Programs"
          breadcrumbLabel="Training"
          imageSrc="/why-choose-office.jpg"
          imageAlt="Live cybersecurity training lab environment"
        />

        <ServicePillarView
          services={TRAINING_PROGRAMS}
          cards={TRAINING_PROGRAMS}
          basePath="/training"
          detailLinkLabel="Explore Program Details"
          introHeading="Nobody learns security by watching slides."
          introParagraph="Every Bytes Encrypt program is built around live labs where participants attack, defend, and investigate real systems, guided by practitioners who do this work for clients every day."
          splitHeading="Attack, defend, and fix in real environments."
          splitParagraph="Whether training college starters, developers, or corporate teams, participants swap seats—exploiting real weaknesses first so they understand how to prevent and detect them in production."
          splitImage={{
            src: "/training-forensics-lab.jpg",
            alt: "Instructor-led cybersecurity lab workstation",
          }}
          supportingHeading="Tailored to each audience in your organization."
          supportingParagraph="We design sessions for executives, IT teams, developers, and general staff so each group gets what it needs and nothing it doesn't—delivered onsite or online with practical knowledge checks."
          supportingImages={[
            {
              src: "/training-secure-coding.jpg",
              alt: "Developer reviewing code security and OWASP Top 10 fixes",
            },
            {
              src: "/training-ai-lab.jpg",
              alt: "Enterprise application security lab setup",
            },
          ]}
          directoryHeading="Explore all training programs."
          directoryDescription="Five hands-on training programs built around live labs, real attack scenarios, and practical defense."
        />
      </main>
      <Footer />
    </div>
  );
}
