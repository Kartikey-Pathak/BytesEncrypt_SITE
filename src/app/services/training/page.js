import ServiceCategoryPage from "@/components/ServiceCategoryPage";

export const metadata = {
  title: "Cyber Security Training | BytesEncrypt",
  description:
    "Hands-on digital forensics, ethical hacking, secure coding SDLC, AI security, and corporate training labs led by BytesEncrypt.",
};

export default function TrainingServicesPage() {
  return <ServiceCategoryPage pillarId="training" />;
}

