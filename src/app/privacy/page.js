import LegalPageView from "@/components/legal/LegalPageView";
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from "@/data/legalData";

export const metadata = {
  title: "Privacy Policy | Bytes Encrypt",
  description:
    "Privacy Policy explaining how Bytes Encrypt handles contact form inquiries, email and WhatsApp communication, and visitor privacy.",
  alternates: {
    canonical: "https://bytes-encrypt-site.vercel.app/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Bytes Encrypt",
    description:
      "Privacy Policy explaining how Bytes Encrypt handles contact form inquiries, email and WhatsApp communication, and visitor privacy.",
    url: "https://bytes-encrypt-site.vercel.app/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageView
      eyebrow="Legal Documentation"
      title="Privacy Policy"
      subtitle="How Bytes Encrypt handles inquiry information, email and WhatsApp communications, and visitor privacy on this website."
      lastUpdated={PRIVACY_LAST_UPDATED}
      alternateLink={{
        label: "View Terms & Conditions",
        href: "/terms",
      }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
