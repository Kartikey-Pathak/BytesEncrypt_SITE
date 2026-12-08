import Navbar from "@/components/Navbar";
import CyberSecurityHero from "@/components/services/cyber-security/CyberSecurityHero";
import CyberSecurityServices from "@/components/services/cyber-security/CyberSecurityServices";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Cyber Security Services | Bytes Encrypt",
  description:
    "Offensive security testing, cloud security, ISO 27001 consulting, Virtual CISO, and security awareness programs from Bytes Encrypt.",
  keywords: [
    "cyber security services",
    "penetration testing",
    "red teaming",
    "cloud security",
    "ISO 27001 consulting",
    "Virtual CISO",
    "security awareness training",
    "Bytes Encrypt",
  ],
  alternates: {
    canonical: "https://bytes-encrypt-site.vercel.app/services/cyber-security",
  },
  openGraph: {
    title: "Cyber Security Services | Bytes Encrypt",
    description:
      "Offensive security testing, cloud security, ISO 27001 consulting, Virtual CISO, and security awareness programs from Bytes Encrypt.",
    url: "https://bytes-encrypt-site.vercel.app/services/cyber-security",
    type: "website",
    images: [
      {
        url: "https://bytes-encrypt-site.vercel.app/why-choose-office.jpg",
        alt: "Cybersecurity operations workstation",
      },
    ],
  },
};

export default function CyberSecurityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <CyberSecurityHero />
        <CyberSecurityServices />
      </main>
      <Footer />
    </div>
  );
}
