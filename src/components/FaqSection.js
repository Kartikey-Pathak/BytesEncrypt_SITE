"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

const FAQ_ITEMS = [
  {
    id: "pentest-vs-scanner",
    question:
      "How is manual Penetration Testing different from automated vulnerability scanning?",
    answer:
      "Automated scans check for known signatures, which can leave chained weaknesses undetected—such as a forgotten staging login combined with a predictable password reset flow. We manually map and test your applications, APIs, and networks the way a motivated attacker would, delivering replayable proof, business-impact notes, developer-ready fix guidance, and one free retest after patching.",
  },
  {
    id: "pentest-vs-red-team",
    question:
      "What is the difference between Penetration Testing and Red Teaming?",
    answer:
      "Penetration testing asks what is vulnerable across a defined system, while Red Teaming asks whether an attacker could reach your crown jewels—such as payroll data, source code, or a production database—without your team noticing. We simulate phishing, stolen credentials, and quiet lateral movement under clear rules of engagement, then replay the exercise hour by hour with a joint detection workshop.",
  },
  {
    id: "ai-security",
    question:
      "Can you test and secure AI assistants, RAG pipelines, and LLM applications?",
    answer:
      "Yes. Our AI Penetration Testing evaluates AI assistants, RAG pipelines, vector stores, and agent permissions against prompt injection, jailbreaks, instruction hijacking, cross-user data leakage, and unauthorized tool access, mapped to the OWASP Top 10 for LLM Applications. We also build AI and LLM applications with per-user permission checks, guardrails, and pre-launch adversarial testing.",
  },
  {
    id: "cloud-and-code",
    question:
      "What is covered in Cloud Security and Secure Code Review engagements?",
    answer:
      "In Cloud Security reviews, we examine AWS, Azure, and Google Cloud permissions, storage, network exposure, secrets, logging, and alerting from an attacker's perspective to deliver a prioritized hardening plan. In Secure Code Reviews, we manually inspect authentication, access control, input handling, and business logic across mainstream languages and frameworks, providing line-level fixes your engineers can paste directly into a pull request.",
  },
  {
    id: "iso-and-vciso",
    question:
      "How do you support ISO 27001 readiness and ongoing security leadership?",
    answer:
      "Our ISMS / ISO 27001 consulting covers scope definition, gap assessment, risk registers, lean policies your team will actually follow, and internal audit support through audit day. For growing companies that need executive leadership without a full-time hire, our Virtual CISO works with your leadership monthly on security strategy, customer questionnaires, risk ownership, and incident readiness.",
  },
  {
    id: "security-awareness",
    question:
      "How does Bytes Encrypt make Security Awareness training memorable for staff?",
    answer:
      "Instead of relying only on slide decks, we run 60 to 90 minute Live Attack Demonstrations showing how a single click compromises a laptop, tailored Phishing Simulations with instant friendly micro-lessons, and short role-based Interactive Awareness Training challenges designed separately for finance teams, developers, and managers.",
  },
  {
    id: "secure-dev-and-training",
    question:
      "How do your Software Development and Training programs work?",
    answer:
      "Our software projects start with a threat model rather than adding security in the final week—covering web apps, mobile apps, backend APIs, DevSecOps pipelines, and site recovery, with a separate tester validating the finished build before launch. Our training programs are built around live labs rather than slides, including Digital Forensics, Ethical Hacking Bootcamps, Secure Coding for developers, AI Security Workshops, and tailored onsite or virtual corporate programs.",
  },
];

export default function FaqSection({
  items = FAQ_ITEMS,
  title = "Frequently Asked Questions",
  description = "Clear answers on how Bytes Encrypt tests, builds, and trains teams across cyber security, software development, and live labs.",
}) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white border-t border-[#E6ECF5] py-20 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.025em] text-[#081C44] leading-[1.12]">
            {title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5D687D] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E6ECF5] bg-[#F5F8FD] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-display text-sm sm:text-base font-bold text-[#081C44] hover:bg-[#EEF4FE] transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    size={16}
                    strokeWidth={1.75}
                    className={`text-[#1F6FE5] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 pt-3 border-t border-[#E6ECF5] bg-white"
                  >
                    <p className="text-sm text-[#5D687D] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
