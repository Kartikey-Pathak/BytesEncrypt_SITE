import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ServicePillarView from "@/components/services/shared/ServicePillarView";
import { SOFTWARE_SERVICES } from "@/data/services";

export const metadata = {
  title: "Software Development Services | Bytes Encrypt",
  description:
    "Security-first web applications, mobile apps, APIs, AI/LLM systems, Cloud & DevSecOps, and website hardening by Bytes Encrypt.",
};

export default function SoftwareDevelopmentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <ServiceBanner
          title="Software Development Services"
          breadcrumbLabel="Software Development"
          imageSrc="/about-practice.jpg"
          imageAlt="Software engineer reviewing secure application architecture"
        />

        <ServicePillarView
          services={SOFTWARE_SERVICES}
          cards={SOFTWARE_SERVICES}
          basePath="/software-development"
          detailLinkLabel="Explore Service Details"
          introHeading="Built by the people who break applications."
          introParagraph="Most software gets security added in the final week, if at all. We work the other way round: the people who break applications for a living help design and build yours. Every project starts with a threat model, not just a feature list."
          splitHeading="Security designed in from the first sprint."
          splitParagraph="From web portals and mobile apps to backend APIs and AI assistants, login, roles, data protection, and logging are built in from day one—and tested before launch by a separate security engineer."
          splitImage={{
            src: "/dev-api-security.jpg",
            alt: "Engineer reviewing application source code and API security architecture",
          }}
          supportingHeading="Fast releases that stay hardened."
          supportingParagraph="Behind every application sits an API, cloud setup, and deployment pipeline. We build repeatable infrastructure as code, CI/CD security gates, and pre-launch adversarial testing so your team can ship weekly and sleep nightly."
          supportingImages={[
            {
              src: "/devsecops-pipeline.jpg",
              alt: "Automated CI/CD deployment pipeline security gates",
            },
            {
              src: "/dev-cloud-hardening.jpg",
              alt: "Cloud infrastructure least-privilege configuration",
            },
          ]}
          directoryHeading="Explore software development capabilities."
          directoryDescription="Six core engineering capabilities covering web apps, mobile apps, APIs, AI systems, DevSecOps, and site hardening."
        />
      </main>
      <Footer />
    </div>
  );
}
