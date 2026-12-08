"use client";

import ServiceDetailView from "@/components/services/shared/ServiceDetailView";
import { CYBER_SERVICES } from "@/data/services";

export default function CyberServiceDetailView({ detail }) {
  return (
    <ServiceDetailView
      detail={detail}
      sidebarItems={CYBER_SERVICES}
      basePath="/services/cyber-security"
      parentBreadcrumb={{
        label: "Cyber Security",
        href: "/services/cyber-security",
      }}
      backLinkLabel="All Cyber Security Services"
      enhancedLayout
    />
  );
}
