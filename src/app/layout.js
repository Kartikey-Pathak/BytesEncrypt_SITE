import { Suspense } from "react";
import Script from "next/script";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import GoogleAnalyticsTracker from "@/components/GoogleAnalyticsTracker";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Bytes Encrypt — Elevate Your Cybersecurity with Research-Driven Solutions",
  description:
    "Penetration testing, red teaming, threat-modeled software development, and hands-on live-lab security training by Bytes Encrypt.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} min-h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#081C44] font-sans selection:bg-[#0B4FF0] selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-96LL3BL1VX"
          strategy="beforeInteractive"
        />
        <Script id="google-analytics" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-96LL3BL1VX');
          `}
        </Script>
        <Suspense fallback={null}>
          <SmoothScroll />
          <GoogleAnalyticsTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
