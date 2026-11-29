import ServiceCategoryPage from "@/components/ServiceCategoryPage";

export const metadata = {
  title: "Cyber Security Services | BytesEncrypt",
  description:
    "Penetration testing, red teaming, AI penetration testing, cloud security, ISO 27001 readiness, and security awareness by BytesEncrypt.",
};

export default function CyberSecurityServicesPage() {
  return <ServiceCategoryPage pillarId="cybersecurity" />;
}

