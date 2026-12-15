import LegalPageView from "@/components/legal/LegalPageView";
import { TERMS_LAST_UPDATED, TERMS_SECTIONS } from "@/data/legalData";

export const metadata = {
  title: "Terms & Conditions | Bytes Encrypt",
  description:
    "Terms and Conditions governing the use of the Bytes Encrypt website and engagement terms for cybersecurity, software development, and training services.",
  alternates: {
    canonical: "https://bytes-encrypt-site.vercel.app/terms",
  },
  openGraph: {
    title: "Terms & Conditions | Bytes Encrypt",
    description:
      "Terms and Conditions governing the use of the Bytes Encrypt website and engagement terms for cybersecurity, software development, and training services.",
    url: "https://bytes-encrypt-site.vercel.app/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <LegalPageView
      eyebrow="Legal Documentation"
      title="Terms & Conditions"
      subtitle="Clear terms governing website usage, authorized security testing, software development, and training engagements with Bytes Encrypt."
      lastUpdated={TERMS_LAST_UPDATED}
      alternateLink={{
        label: "View Privacy Policy",
        href: "/privacy",
      }}
      sections={TERMS_SECTIONS}
    />
  );
}
