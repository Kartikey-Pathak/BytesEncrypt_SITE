import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceBanner from "@/components/services/shared/ServiceBanner";
import ServicePillarView from "@/components/services/shared/ServicePillarView";
import { SOFTWARE_SERVICES } from "@/data/services";

export const metadata = {
  title: "Software Development Services | Bytes Encrypt",
  description:
    "Custom web applications, mobile apps, REST and GraphQL APIs, AI/LLM systems, Cloud & DevOps pipelines, and website development and maintenance by Bytes Encrypt.",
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
          imageAlt="Software engineers collaborating on custom application architecture"
        />

        <ServicePillarView
          services={SOFTWARE_SERVICES}
          cards={SOFTWARE_SERVICES}
          basePath="/software-development"
          detailLinkLabel="Explore Service Details"
          introHeading="Software engineered for scale, usability, and impact."
          introParagraph="Off-the-shelf tools force your operations into rigid templates. We design and engineer custom web platforms, mobile apps, backend APIs, and AI workflows tailored cleanly around how your business operates—with 100% source code ownership from day one."
          splitHeading="Full-stack delivery from discovery to production."
          splitParagraph="From intuitive UI/UX design and responsive React and Next.js frontends to scalable databases, third-party integrations, and automated QA, one cohesive engineering team handles every sprint with transparent demos and clean documentation."
          splitImage={{
            src: "/dev-api-security.jpg",
            alt: "Engineer building modular application source code and backend API architecture",
          }}
          supportingHeading="Fast, repeatable cloud releases built to scale."
          supportingParagraph="Every product relies on reliable infrastructure and smooth deployments. We configure cloud foundations on AWS, Azure, and GCP with Infrastructure as Code, automated CI/CD build and test pipelines, and proactive monitoring so your team ships weekly."
          supportingImages={[
            {
              src: "/devsecops-pipeline.jpg",
              alt: "Automated CI/CD build and deployment pipeline",
            },
            {
              src: "/dev-cloud-hardening.jpg",
              alt: "Multi-cloud infrastructure orchestration and telemetry",
            },
          ]}
          directoryHeading="Explore software development capabilities."
          directoryDescription="Six core engineering capabilities covering web apps, mobile apps, APIs, AI/LLM workflows, cloud DevOps, and website maintenance."
        />
      </main>
      <Footer />
    </div>
  );
}
