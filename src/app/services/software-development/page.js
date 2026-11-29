import ServiceCategoryPage from "@/components/ServiceCategoryPage";

export const metadata = {
  title: "Software Development Services | BytesEncrypt",
  description:
    "Secure web applications, mobile apps, APIs, LLM systems, DevSecOps pipelines, and recovery engineered by BytesEncrypt.",
};

export default function SoftwareDevelopmentServicesPage() {
  return <ServiceCategoryPage pillarId="development" />;
}

