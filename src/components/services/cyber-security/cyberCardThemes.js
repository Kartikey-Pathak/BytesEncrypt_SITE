export const CYBER_CARD_THEMES = {
  indigo: {
    cardClass:
      "bg-[#EEECFA] border-[#DCD7F7] hover:border-[#4338CA] hover:shadow-[0_24px_50px_-12px_rgba(67,56,202,0.4)]",
    hoverGrad: "from-[#4338CA] to-[#1E1B4B]",
    accent: "#4338CA",
    categoryClass: "text-[#4338CA]",
    descColor: "#435066",
  },
  mint: {
    cardClass:
      "bg-[#E6F5EC] border-[#C9E9D5] hover:border-[#059669] hover:shadow-[0_24px_50px_-12px_rgba(5,150,105,0.38)]",
    hoverGrad: "from-[#059669] to-[#064E3B]",
    accent: "#047857",
    categoryClass: "text-[#047857]",
    descColor: "#435066",
  },
  lilac: {
    cardClass:
      "bg-[#F2ECFB] border-[#E1D2F7] hover:border-[#7C3AED] hover:shadow-[0_24px_50px_-12px_rgba(124,58,237,0.38)]",
    hoverGrad: "from-[#7C3AED] to-[#4C1D95]",
    accent: "#6D28D9",
    categoryClass: "text-[#6D28D9]",
    descColor: "#435066",
  },
  peach: {
    cardClass:
      "bg-[#FBEDE0] border-[#F6D7BA] hover:border-[#EA580C] hover:shadow-[0_24px_50px_-12px_rgba(234,88,12,0.38)]",
    hoverGrad: "from-[#EA580C] to-[#9A3412]",
    accent: "#C2410C",
    categoryClass: "text-[#C2410C]",
    descColor: "#435066",
  },
  sky: {
    cardClass:
      "bg-[#E8F2FE] border-[#C9E0FC] hover:border-[#0B4FF0] hover:shadow-[0_24px_50px_-12px_rgba(11,79,240,0.42)]",
    hoverGrad: "from-[#1261FF] to-[#0038C8]",
    accent: "#0B4FF0",
    categoryClass: "text-[#0B4FF0]",
    descColor: "#435066",
  },
  rose: {
    cardClass:
      "bg-[#FDF0F2] border-[#F8D6DC] hover:border-[#E11D48] hover:shadow-[0_24px_50px_-12px_rgba(225,29,72,0.38)]",
    hoverGrad: "from-[#E11D48] to-[#881337]",
    accent: "#BE123C",
    categoryClass: "text-[#BE123C]",
    descColor: "#435066",
  },
  teal: {
    cardClass:
      "bg-[#E7F6F5] border-[#C5E9E6] hover:border-[#0D9488] hover:shadow-[0_24px_50px_-12px_rgba(13,148,136,0.38)]",
    hoverGrad: "from-[#0D9488] to-[#115E59]",
    accent: "#0F766E",
    categoryClass: "text-[#0F766E]",
    descColor: "#435066",
  },
  slate: {
    cardClass:
      "bg-[#EDF2FA] border-[#D4E0F3] hover:border-[#1D4ED8] hover:shadow-[0_24px_50px_-12px_rgba(29,78,216,0.4)]",
    hoverGrad: "from-[#1D4ED8] to-[#001F54]",
    accent: "#1D4ED8",
    categoryClass: "text-[#1D4ED8]",
    descColor: "#435066",
  },
};

export const CATEGORY_CARD_CONFIG = {
  "offensive-security": {
    theme: "indigo",
    image: "/services/category-offensive-security.jpg",
    imageAlt: "Manual offensive penetration testing and red team operations",
  },
  "cloud-security": {
    theme: "mint",
    image: "/Shifting-Paradigms-Cloud-Security-in-the-Post-Pandemic-Era-scaled.jpg",
    imageAlt: "Multi-cloud permission and architecture security review",
  },
  "security-consulting": {
    theme: "lilac",
    image: "/services/executive-advisory.jpg",
    imageAlt: "ISO 27001 readiness and executive Virtual CISO advisory",
  },
  "security-awareness": {
    theme: "peach",
    image: "/services/security-workshop.jpg",
    imageAlt: "Live attack demonstrations and security awareness workshops",
  },
};

export const SERVICE_CARD_CONFIG = {
  "penetration-testing": {
    theme: "indigo",
    image: "/Penetration-testing.webp",
    imageAlt: "Penetration testing exploitation and verification methodology",
  },
  "red-teaming": {
    theme: "rose",
    image: "/RedTeaming.jpg",
    imageAlt: "Adversarial red teaming simulation against production defenses",
  },
  "vulnerability-scanning": {
    theme: "mint",
    image: "/vulnerability.png",
    imageAlt: "Scheduled vulnerability scanning and prioritized remediation",
  },
  "ai-penetration-testing": {
    theme: "lilac",
    image: "/ai-penetration-testing.jpg",
    imageAlt: "Adversarial testing for LLM prompts, RAG pipelines, and agents",
  },
  "secure-code-review": {
    theme: "sky",
    image: "/secure-code-review.jpg",
    imageAlt: "Manual source code security review and developer fix guidance",
  },
  "cloud-security": {
    theme: "slate",
    image: "/cloud-security.avif",
    imageAlt: "AWS, Azure, and Google Cloud attacker-side hardening review",
  },
  "isms-iso-27001": {
    theme: "teal",
    image: "/ISO.jpg",
    imageAlt: "ISMS governance and ISO 27001 certification readiness",
  },
  "virtual-ciso": {
    theme: "indigo",
    image: "/Virtual-CISO-CSO.webp",
    imageAlt: "Virtual CISO executive security strategy and audit leadership",
  },
  "live-attack-demonstration": {
    theme: "peach",
    image: "/live-demo.jpg",
    imageAlt: "Live staged cyberattack demonstration for employee awareness",
  },
  "phishing-simulation": {
    theme: "rose",
    image: "/Phishing.jpg",
    imageAlt: "Realistic employee phishing simulation campaign and micro-lessons",
  },
  "interactive-awareness-training": {
    theme: "mint",
    image: "/Interactive-Awareness-Training.avif",
    imageAlt: "Role-based interactive cybersecurity awareness training",
  },
};

export const SOFTWARE_CARD_CONFIG = {
  "secure-web-applications": {
    theme: "indigo",
    image: "/web-app.jpg",
    imageAlt:
      "Secure web application engineering and responsive interface architecture",
    aspectClass: "aspect-[16/9]",
  },
  "mobile-apps": {
    theme: "peach",
    image: "/mobile-app.jpg",
    imageAlt: "Secure Android and iOS mobile application development",
    aspectClass: "aspect-[16/9]",
  },
  "apis-backend-systems": {
    theme: "sky",
    image: "/api-and-backend.png",
    imageAlt: "Cloud APIs, backend services, and access control architecture",
    aspectClass: "aspect-[16/9]",
  },
  "ai-llm-applications": {
    theme: "lilac",
    image: "/ai-llm.jpg",
    imageAlt: "Secure AI and LLM application workflows and guardrails",
    aspectClass: "aspect-[16/9]",
  },
  "cloud-devsecops": {
    theme: "mint",
    image: "/cloud-devops.jpg",
    imageAlt:
      "Cloud infrastructure encryption and automated DevSecOps pipelines",
    aspectClass: "aspect-[16/9]",
  },
  "website-build-repair-hardening": {
    theme: "teal",
    image: "/Website-Build-Repair-and-Hardening.jpg",
    imageAlt: "Website design, malware repair, and security hardening",
    aspectClass: "aspect-[16/9]",
  },
};

export const TRAINING_CARD_CONFIG = {
  "cybersecurity-digital-forensics": {
    theme: "indigo",
    image: "/training-forensics-lab.jpg",
    imageAlt:
      "Hands-on cybersecurity and digital forensics investigation lab",
    aspectClass: "aspect-[16/10]",
  },
  "ethical-hacking-bootcamp": {
    theme: "rose",
    image: "/Ethical Hacking Bootcamp.jpg",
    imageAlt:
      "Live ethical hacking bootcamp capture-the-flag challenge session",
    aspectClass: "aspect-[16/10]",
  },
  "secure-coding-secure-sdlc": {
    theme: "sky",
    image: "/training-secure-coding.jpg",
    imageAlt:
      "Developers practicing secure coding and OWASP Top 10 remediation",
    aspectClass: "aspect-[16/10]",
  },
  "ai-llm-security-workshop": {
    theme: "lilac",
    image: "/training-ai-lab.jpg",
    imageAlt: "Hands-on AI and LLM prompt injection defense workshop",
    aspectClass: "aspect-[16/10]",
  },
  "corporate-security-programs": {
    theme: "mint",
    image: "/services/training-corporate-seminar.jpg",
    imageAlt: "Tailored corporate security workshop for leadership and staff",
    aspectClass: "aspect-[16/10]",
  },
};

export const CARD_CONFIG_BY_BASEPATH = {
  "/services/cyber-security": SERVICE_CARD_CONFIG,
  "/software-development": SOFTWARE_CARD_CONFIG,
  "/training": TRAINING_CARD_CONFIG,
};

const PILLAR_THEMES = {
  cybersecurity: "indigo",
  development: "sky",
  training: "peach",
};

export function getServiceItemTheme(itemId) {
  if (!itemId) return null;
  return (
    CATEGORY_CARD_CONFIG[itemId]?.theme ||
    SERVICE_CARD_CONFIG[itemId]?.theme ||
    SOFTWARE_CARD_CONFIG[itemId]?.theme ||
    TRAINING_CARD_CONFIG[itemId]?.theme ||
    PILLAR_THEMES[itemId] ||
    null
  );
}

export function getCyberCardConfig(id, map) {
  const entry = map[id] || {
    theme: "sky",
    image: "/about-practice.jpg",
    imageAlt: "Bytes Encrypt cyber security service",
  };
  return {
    ...entry,
    palette: CYBER_CARD_THEMES[entry.theme] || CYBER_CARD_THEMES.sky,
  };
}
