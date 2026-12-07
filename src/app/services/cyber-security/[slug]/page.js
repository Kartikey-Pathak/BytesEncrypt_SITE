import { notFound } from "next/navigation";
import CyberServiceDetailView from "@/components/services/cyber-security/CyberServiceDetailView";
import {
  CYBER_SUBROUTE_DETAILS,
  CYBER_SUBROUTE_SLUGS,
} from "@/data/cyberSubRoutes";

export function generateStaticParams() {
  return CYBER_SUBROUTE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = CYBER_SUBROUTE_DETAILS[slug];

  if (!detail) {
    return {
      title: "Cyber Security Service | Bytes Encrypt",
    };
  }

  return {
    title: detail.metaTitle,
    description: detail.metaDescription,
  };
}

export default async function CyberServiceDetailPage({ params }) {
  const { slug } = await params;
  const detail = CYBER_SUBROUTE_DETAILS[slug];

  if (!detail) {
    notFound();
  }

  return <CyberServiceDetailView detail={detail} />;
}
