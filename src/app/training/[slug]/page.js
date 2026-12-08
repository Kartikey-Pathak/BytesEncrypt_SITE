import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/services/shared/ServiceDetailView";
import { TRAINING_PROGRAMS } from "@/data/services";
import {
  TRAINING_SUBROUTE_DETAILS,
  TRAINING_SUBROUTE_SLUGS,
} from "@/data/trainingSubRoutes";

export function generateStaticParams() {
  return TRAINING_SUBROUTE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = TRAINING_SUBROUTE_DETAILS[slug];

  if (!detail) {
    return {
      title: "Training Program | Bytes Encrypt",
    };
  }

  return {
    title: detail.metaTitle,
    description: detail.metaDescription,
  };
}

export default async function TrainingDetailPage({ params }) {
  const { slug } = await params;
  const detail = TRAINING_SUBROUTE_DETAILS[slug];

  if (!detail) {
    notFound();
  }

  return (
    <ServiceDetailView
      detail={detail}
      sidebarItems={TRAINING_PROGRAMS}
      basePath="/training"
      parentBreadcrumb={{
        label: "Training",
        href: "/training",
      }}
      backLinkLabel="All Training Programs"
      highlightsHeading="Key program highlights"
      comparisonOtherLabel="Slide-Only Courses"
      calloutDescription="Speak directly with a Bytes Encrypt training instructor."
      enhancedLayout
    />
  );
}
