import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/services/shared/ServiceDetailView";
import { SOFTWARE_SERVICES } from "@/data/services";
import {
  SOFTWARE_SUBROUTE_DETAILS,
  SOFTWARE_SUBROUTE_SLUGS,
} from "@/data/softwareSubRoutes";

export function generateStaticParams() {
  return SOFTWARE_SUBROUTE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = SOFTWARE_SUBROUTE_DETAILS[slug];

  if (!detail) {
    return {
      title: "Software Development Service | Bytes Encrypt",
    };
  }

  return {
    title: detail.metaTitle,
    description: detail.metaDescription,
  };
}

export default async function SoftwareDevelopmentDetailPage({ params }) {
  const { slug } = await params;
  const detail = SOFTWARE_SUBROUTE_DETAILS[slug];

  if (!detail) {
    notFound();
  }

  return (
    <ServiceDetailView
      detail={detail}
      sidebarItems={SOFTWARE_SERVICES}
      basePath="/software-development"
      parentBreadcrumb={{
        label: "Software Development",
        href: "/software-development",
      }}
      backLinkLabel="All Software Development Services"
      highlightsHeading="Key service offerings"
      comparisonOtherLabel="Typical Agencies & Templates"
      calloutDescription="Speak directly with a Bytes Encrypt software & security engineer."
      enhancedLayout
    />
  );
}
