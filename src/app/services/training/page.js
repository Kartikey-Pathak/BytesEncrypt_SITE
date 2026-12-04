import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ServicePillarView from "@/components/services/shared/ServicePillarView";
import { TRAINING_PROGRAMS } from "@/data/services";

export const metadata = {
  title: "Training Programs",
  description:
    "Live-lab cybersecurity, ethical hacking, secure coding, AI security, and corporate training programs from Bytes Encrypt.",
};

const TRAINING_CARDS = [
  {
    id: "cybersecurity-digital-forensics",
    title: "Cybersecurity & Digital Forensics",
    shortDescription:
      "Build a small network, attack it, detect the intrusion, and investigate real forensic evidence from both sides.",
    icon: "shield",
  },
  {
    id: "ethical-hacking-bootcamp",
    title: "Ethical Hacking Bootcamp",
    shortDescription:
      "Intensive capture-the-flag labs covering reconnaissance, web, network, Active Directory, and report writing.",
    icon: "terminal",
  },
  {
    id: "secure-coding-sdlc",
    title: "Secure Coding & Secure SDLC",
    shortDescription:
      "Developers exploit a vulnerable app first, then fix it—learning threat modeling, OWASP Top 10, and pipeline basics.",
    icon: "book",
  },
  {
    id: "ai-llm-security-workshop",
    title: "AI & LLM Security Workshop",
    shortDescription:
      "Attack a purpose-built AI assistant for prompt injection and data leakage first-hand, then apply practical guardrails.",
    icon: "cpu",
  },
  {
    id: "corporate-security-programs",
    title: "Corporate Security Programs",
    shortDescription:
      "Tuned onsite or virtual programs for executives, IT teams, developers, and general staff based on a needs assessment.",
    icon: "users",
  },
];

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
          cards={TRAINING_CARDS}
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
