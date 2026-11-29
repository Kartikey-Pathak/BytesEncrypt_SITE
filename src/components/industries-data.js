export const INDUSTRIES = [
  {
    id: "retail",
    name: "Retail & eCommerce",
    coordinates: [-102, 41],
    labelSide: "left",
    accentColor: "#4F46E5",
    description:
      "Closing forgotten staging logins, chained reset-token flaws, and storefront compromises before attackers reach checkout or customer data.",
    offerings: [
      {
        name: "Penetration Testing",
        tagline: "Your scanner says green. We say prove it.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Website Build, Repair & Hardening",
        tagline: "Beautiful sites that can take a punch.",
        href: "#services",
        pillarId: "development",
      },
      {
        name: "Phishing Simulation",
        tagline: "Practice on us, so the real thing feels familiar.",
        href: "#services",
        pillarId: "cybersecurity",
      },
    ],
  },
  {
    id: "finance",
    name: "Financial Services",
    coordinates: [-73, 36],
    labelSide: "right",
    accentColor: "#4338CA",
    description:
      "Protecting transaction APIs, internal portals, and customer-facing AI assistants with strict server-side access rules and code review.",
    offerings: [
      {
        name: "Secure Code Review",
        tagline: "Read the code the way an attacker reads it.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "AI Penetration Testing",
        tagline: "Your chatbot has access to real data. Let us talk to it first.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "APIs & Backend Systems",
        tagline: "The part users never see is the part attackers go for.",
        href: "#services",
        pillarId: "development",
      },
    ],
  },
  {
    id: "utilities",
    name: "Energy & Utilities",
    coordinates: [-56, -14],
    labelSide: "right",
    accentColor: "#0EA5E9",
    description:
      "Scheduled vulnerability validation, adversarial fire drills, and audience-tuned staff readiness across distributed operations.",
    offerings: [
      {
        name: "Vulnerability Scanning",
        tagline: "Weaknesses don't wait for your annual audit.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Red Teaming",
        tagline: "One goal. No rules for the attacker.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Corporate Security Programs",
        tagline: "One program, tuned for each audience in your company.",
        href: "#training",
        pillarId: "training",
      },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    coordinates: [4, 49],
    labelSide: "left",
    accentColor: "#10B981",
    description:
      "Hardening patient portals, cloud storage permissions, and practical ISO 27001 management systems that work every day.",
    offerings: [
      {
        name: "ISMS / ISO 27001",
        tagline: "Certification without the paperwork maze.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Cloud Security",
        tagline: "The breach usually starts with a checkbox.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Secure Web Applications",
        tagline: "Built by the people who know how websites get broken.",
        href: "#services",
        pillarId: "development",
      },
    ],
  },
  {
    id: "government",
    name: "Public Institutions",
    coordinates: [16, 40],
    labelSide: "right",
    accentColor: "#6366F1",
    description:
      "Testing incident detection under realistic red-team pressure and building lasting security habits with live attack demonstrations.",
    offerings: [
      {
        name: "Red Teaming",
        tagline: "Your team gets a real fire drill.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Live Attack Demonstration",
        tagline: "Watch your own inbox get hacked. Never forget it.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Virtual CISO",
        tagline: "A seasoned security leader, on your schedule.",
        href: "#services",
        pillarId: "cybersecurity",
      },
    ],
  },
  {
    id: "pharmaceutical",
    name: "Life Sciences & R&D",
    coordinates: [48, 25],
    labelSide: "left",
    accentColor: "#8B5CF6",
    description:
      "Keeping proprietary research, knowledge assistants, and cloud repositories isolated with per-user RAG permissions and vCISO guidance.",
    offerings: [
      {
        name: "AI & LLM Applications",
        tagline: "Assistants that help without oversharing.",
        href: "#services",
        pillarId: "development",
      },
      {
        name: "Cloud Security",
        tagline: "Least-privilege reviews across AWS, Azure, and GCP.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "Virtual CISO",
        tagline: "Security strategy tied to your growth plans.",
        href: "#services",
        pillarId: "cybersecurity",
      },
    ],
  },
  {
    id: "education",
    name: "Education & Campuses",
    coordinates: [78, 21],
    labelSide: "right",
    accentColor: "#10B981",
    description:
      "Hands-on attack, defense, and digital forensics labs where colleges and career starters work through real incidents from both sides.",
    offerings: [
      {
        name: "Cybersecurity & Digital Forensics",
        tagline: "From curious to capable, one lab at a time.",
        href: "#training",
        pillarId: "training",
      },
      {
        name: "Ethical Hacking Bootcamp",
        tagline: "Learn to think like the person you're defending against.",
        href: "#training",
        pillarId: "training",
      },
      {
        name: "Interactive Awareness Training",
        tagline: "Learning that feels like a game, and sticks like one.",
        href: "#services",
        pillarId: "cybersecurity",
      },
    ],
  },
  {
    id: "telecom",
    name: "SaaS & Telecom",
    coordinates: [118, 35],
    labelSide: "right",
    accentColor: "#4F46E5",
    description:
      "Shipping weekly without sacrificing safety using automated CI/CD security gates, hardened mobile apps, and secure developer SDLC labs.",
    offerings: [
      {
        name: "Cloud & DevSecOps",
        tagline: "Ship weekly. Sleep nightly.",
        href: "#services",
        pillarId: "development",
      },
      {
        name: "Mobile Apps",
        tagline: "Small screen, big attack surface.",
        href: "#services",
        pillarId: "development",
      },
      {
        name: "Secure Coding & SDLC",
        tagline: "Fewer bugs reach production when devs exploit them first.",
        href: "#training",
        pillarId: "training",
      },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Enterprise",
    coordinates: [138, -25],
    labelSide: "left",
    accentColor: "#0EA5E9",
    description:
      "Turning human teams into a resilient layer with role-based awareness, continuous vulnerability triage, and clear leadership reporting.",
    offerings: [
      {
        name: "Vulnerability Scanning",
        tagline: "Manual validation so teams never chase false alarms.",
        href: "#services",
        pillarId: "cybersecurity",
      },
      {
        name: "AI & LLM Security Workshop",
        tagline: "Break an AI model before it breaks your reputation.",
        href: "#training",
        pillarId: "training",
      },
      {
        name: "Interactive Awareness Training",
        tagline: "Short role-based modules instead of one long course.",
        href: "#services",
        pillarId: "cybersecurity",
      },
    ],
  },
];

export const NETWORK_CONNECTIONS = [
  { id: "c1", from: "retail", to: "finance", curveOffset: -24 },
  { id: "c2", from: "finance", to: "healthcare", curveOffset: -36 },
  { id: "c3", from: "finance", to: "utilities", curveOffset: 24 },
  { id: "c4", from: "healthcare", to: "government", curveOffset: -18 },
  { id: "c5", from: "government", to: "pharmaceutical", curveOffset: -22 },
  { id: "c6", from: "pharmaceutical", to: "education", curveOffset: -18 },
  { id: "c7", from: "education", to: "telecom", curveOffset: -26 },
  { id: "c8", from: "education", to: "manufacturing", curveOffset: 28 },
  { id: "c9", from: "telecom", to: "manufacturing", curveOffset: 16 },
];

export const RELAY_COORDINATES = [
  [-86, 22],
  [-28, 34],
  [30, 52],
  [64, 34],
  [104, 14],
];
