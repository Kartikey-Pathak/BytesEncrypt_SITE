import Navbar from "@/components/Navbar";
import CyberSecurityHero from "@/components/services/cyber-security/CyberSecurityHero";
import CyberSecurityServices from "@/components/services/cyber-security/CyberSecurityServices";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Cyber Security Services",
  description:
    "Offensive security testing, cloud security, ISO 27001 consulting, Virtual CISO, and security awareness programs from Bytes Encrypt.",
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
