"use client";

import { Terminal } from "@/components/ui/terminal";

const ABOUT_COMMANDS = [
  "whoami --company",
  "cat ./philosophy.txt",
  "ls ./divisions/",
  "echo contact@bytesencrypt.com",
];

const ABOUT_OUTPUTS = {
  0: [
    "Bytes Encrypt — Offensive Security, Secure Software & Live-Lab Training",
    "Built by practitioners who break applications for a living.",
  ],
  1: [
    "✔ Scanners miss what a patient human attacker can chain together.",
    "✔ Every software build starts with a threat model, not just a feature list.",
    "✔ Nobody learns security by watching slides — every course runs in live labs.",
  ],
  2: [
    "01-cyber-security/    Pen testing, red teaming, AI testing, cloud, ISO 27001, vCISO & awareness",
    "02-software-dev/      Secure web, mobile, APIs, LLM apps, DevSecOps & site hardening",
    "03-training-labs/     Forensics, ethical hacking bootcamps, secure SDLC & AI workshops",
  ],
  3: ["contact@bytesencrypt.com — Clear scope, NDA ready."],
};

export default function AboutTerminal() {
  return (
    <section
      id="about"
      className="w-full bg-[#090B11] border-t border-white/10 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 sm:mb-10 max-w-2xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-indigo-300 mb-2.5">
            About Bytes Encrypt
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-white leading-tight">
            Security tested in the open. Software engineered to hold.
          </h2>
        </div>

        <Terminal
          commands={ABOUT_COMMANDS}
          outputs={ABOUT_OUTPUTS}
          username="bytesencrypt"
          typingSpeed={38}
          delayBetweenCommands={850}
        />
      </div>
    </section>
  );
}
