import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "BytesEncrypt — Offensive Cyber Security, Secure Software & Live-Lab Training",
  description:
    "BytesEncrypt breaks applications before attackers do, builds software with security designed in from day one, and trains teams through hands-on live labs.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0B0D12] font-sans selection:bg-indigo-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
