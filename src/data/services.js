export const PILLARS = [
  {
    id: "cybersecurity",
    number: "01",
    label: "Cyber Security",
    href: "/services/cyber-security",
    title: "Cyber Security Services",
    subtitle:
      "We test, harden, and prepare your systems and people against real attackers.",
    shortDesc:
      "Penetration testing, red teaming, AI security, cloud hardening, ISO 27001, and awareness.",
  },
  {
    id: "development",
    number: "02",
    label: "Software Development",
    href: "/services/software-development",
    title: "Software Development Services",
    subtitle:
      "Most software gets security added in the final week, if at all. We work the other way round: the people who break applications for a living help design and build yours. Every project starts with a threat model, not just a feature list.",
    shortDesc:
      "Secure web apps, mobile apps, APIs, LLM systems, DevSecOps pipelines, and recovery.",
  },
  {
    id: "training",
    number: "03",
    label: "Training",
    href: "/services/training",
    title: "Hands-On Security Training",
    subtitle:
      "Nobody learns security by watching slides. Every Bytes Encrypt program is built around live labs where participants attack, defend and investigate real systems, guided by people who do this work for clients.",
    shortDesc:
      "Live attack, defense, secure coding, AI security, and digital forensics workshops.",
  },
];

export const SERVICE_PATHWAYS = [
  {
    id: "cyber-security",
    pillarId: "cybersecurity",
    href: "/services/cyber-security",
    title: "Cyber Security Services",
    summary:
      "Penetration testing, red teaming, AI security, cloud hardening, ISO 27001, and human awareness.",
    strokeColor: "#22D3EE",
  },
  {
    id: "software-development",
    pillarId: "development",
    href: "/services/software-development",
    title: "Software Development",
    summary:
      "Threat-modeled web apps, mobile apps, APIs, LLM systems, and automated DevSecOps pipelines.",
    strokeColor: "#38BDF8",
  },
  {
    id: "training",
    pillarId: "training",
    href: "/services/training",
    title: "Hands-On Security Training",
    summary:
      "Live attack, defense, and digital forensics labs for colleges, developers, and corporate teams.",
    strokeColor: "#34D399",
  },
];

export const CYBER_GROUPS = [
  {
    id: "all",
    label: "All",
    tagline: "Offensive testing, cloud hardening, strategy, and human defense.",
  },
  {
    id: "offensive",
    label: "Offensive Security",
    tagline: "We break in so no one else can",
  },
  {
    id: "cloud",
    label: "Cloud Security",
    tagline: "Where one setting decides everything",
  },
  {
    id: "consulting",
    label: "Security Consulting",
    tagline: "The strategy behind the controls",
  },
  {
    id: "awareness",
    label: "Security Awareness",
    tagline: "Turning people into your strongest layer",
  },
];

export const SERVICES = [
  // 1. CYBER SECURITY — OFFENSIVE SECURITY
  {
    id: "penetration-testing",
    pillar: "cybersecurity",
    group: "offensive",
    groupLabel: "Offensive Security",
    icon: "Bug01Icon",
    title: "Penetration Testing",
    tagline: "Your scanner says green. We say prove it.",
    story:
      "A retail client once passed every automated scan, yet a forgotten staging login and a predictable password reset link gave us admin access in under two hours. That gap, between what tools report and what a patient human can chain together, is where we work. We map your applications, APIs and networks, then attack them the way a motivated stranger would, and show you each step on screen.",
    highlights: [
      "Every finding comes with a replayable proof, not a vague severity label",
      "Business-impact notes: what an attacker could actually take or change",
      "Fix guidance written for the developer who will do the work",
      "One free retest once you have patched",
    ],
  },
  {
    id: "red-teaming",
    pillar: "cybersecurity",
    group: "offensive",
    groupLabel: "Offensive Security",
    icon: "IncognitoIcon",
    title: "Red Teaming",
    tagline: "One goal. No rules for the attacker. Your team gets a real fire drill.",
    story:
      'Penetration tests ask "what is vulnerable?". A red team asks "could someone reach your crown jewels without you noticing?". We pick a target such as payroll data, source code or a production database, then use phishing, stolen credentials and quiet lateral movement to get there. Your security team defends as usual, and afterward we sit down together and replay the attack hour by hour.',
    highlights: [
      "A single agreed objective and clear rules of engagement",
      "A minute-by-minute attack story your leadership can follow",
      "Honest scoring of what your team spotted, missed and how fast they reacted",
      "A joint workshop that turns the exercise into better detection",
    ],
  },
  {
    id: "vulnerability-scanning",
    pillar: "cybersecurity",
    group: "offensive",
    groupLabel: "Offensive Security",
    icon: "Activity02Icon",
    title: "Vulnerability Scanning",
    tagline: "Weaknesses don't wait for your annual audit.",
    story:
      "A server that was safe in January can be exposed by March. We run scheduled scans across your servers, websites and cloud assets, then do what the scanner can't: remove the noise and rank what is truly urgent. You get a short, ordered fix list instead of a 400-page export.",
    highlights: [
      "Weekly, monthly or quarterly rhythm based on how fast you change",
      "Manual validation so your team never chases false alarms",
      "A simple trend view: are you getting safer or just busier?",
      "Patch priorities explained in plain language",
    ],
  },
  {
    id: "ai-penetration-testing",
    pillar: "cybersecurity",
    group: "offensive",
    groupLabel: "Offensive Security",
    icon: "AiScanIcon",
    title: "AI Penetration Testing",
    tagline: "Your chatbot has access to real data. Let us talk to it first.",
    story:
      "An AI assistant that can read documents, query databases or call tools is a new kind of door into your business. We try to talk it into leaking another customer's data, ignoring its instructions, or using a tool it should never touch. We also test the hidden layers: your document store, retrieval filters and the permissions your agent runs with.",
    highlights: [
      "Prompt injection, jailbreaks and instruction-hijacking attempts",
      "Checks that one user can never see another user's data",
      "Review of RAG pipelines, vector stores and agent permissions",
      "Findings mapped to the OWASP Top 10 for LLM Applications",
    ],
  },
  {
    id: "secure-code-review",
    pillar: "cybersecurity",
    group: "offensive",
    groupLabel: "Offensive Security",
    icon: "FileKeyIcon",
    title: "Secure Code Review",
    tagline: "Read the code the way an attacker reads it.",
    story:
      "Most serious bugs are visible long before launch, if someone reads with an attacker's eyes. We follow how data enters your application, where it is trusted when it shouldn't be, and how secrets and permissions are handled. Static tools give us a head start; human judgment finds the logic flaws they miss.",
    highlights: [
      "Focus on authentication, access control, input handling and cryptography",
      "Line-level fixes your developers can paste into a pull request",
      "Optional walkthrough call with your engineers",
      "Works on any mainstream language or framework",
    ],
  },

  // 1. CYBER SECURITY — CLOUD SECURITY
  {
    id: "cloud-security",
    pillar: "cybersecurity",
    group: "cloud",
    groupLabel: "Cloud Security",
    icon: "CloudServerIcon",
    title: "Cloud Security",
    tagline: "The breach usually starts with a checkbox.",
    story:
      "A storage bucket set to public, an access key left in a repository, a role that can do far more than it should: cloud incidents are rarely clever, they are small and avoidable. We review your AWS, Azure or Google Cloud setup from the attacker's side, find the shortcuts to your data, and give you a hardening plan ordered by how quickly it reduces risk.",
    highlights: [
      "Identity and permission review focused on least privilege",
      "Network exposure, storage, database and secrets checks",
      "Logging and alerting: would you notice if someone got in?",
      "A prioritized roadmap with quick wins first",
    ],
  },

  // 1. CYBER SECURITY — SECURITY CONSULTING
  {
    id: "isms-iso-27001",
    pillar: "cybersecurity",
    group: "consulting",
    groupLabel: "Security Consulting",
    icon: "Certificate01Icon",
    title: "ISMS / ISO 27001",
    tagline: "Certification without the paperwork maze.",
    story:
      "Customers increasingly ask one question before signing: are you ISO 27001 certified? We take you there in plain steps. We define what is in scope, assess risks, write only the policies you will actually follow, and prepare your team for the auditor. The goal is a management system that works on a normal Tuesday, not just on audit day.",
    highlights: [
      "Gap assessment and honest readiness score",
      "Risk register and treatment plan",
      "Practical policies, procedures and evidence templates",
      "Internal audit and audit-day support",
    ],
  },
  {
    id: "virtual-ciso",
    pillar: "cybersecurity",
    group: "consulting",
    groupLabel: "Security Consulting",
    icon: "Compass01Icon",
    title: "Virtual CISO",
    tagline: "A seasoned security leader, on your schedule.",
    story:
      "Growing companies face enterprise-level security questions long before they can justify a full-time executive. Our vCISO sits with your leadership each month, owns the security roadmap, answers customer questionnaires, and is the calm voice when something goes wrong.",
    highlights: [
      "Security strategy tied to your growth plans",
      "Policy, risk and compliance ownership",
      "Support for vendor reviews and customer security audits",
      "Incident readiness planning and leadership reporting",
    ],
  },

  // 1. CYBER SECURITY — SECURITY AWARENESS
  {
    id: "live-attack-demonstration",
    pillar: "cybersecurity",
    group: "awareness",
    groupLabel: "Security Awareness",
    icon: "LaptopCheckIcon",
    title: "Live Attack Demonstration",
    tagline: "Watch your own inbox get hacked. Then you'll never forget it.",
    story:
      "Slides don't change habits, but watching a laptop get taken over in five minutes does. In this live session our team stages the attack on stage: a convincing email, one click, and then the attacker's screen is projected for everyone. Staff leave with a few simple habits and a healthy respect for the pause before clicking.",
    highlights: [
      "60 to 90 minute live show, tailored to your industry",
      "Real techniques, safely run in a controlled setup",
      "Takeaways everyone remembers: three habits, not thirty rules",
      "Open Q&A with the people doing the hacking",
    ],
  },
  {
    id: "phishing-simulation",
    pillar: "cybersecurity",
    group: "awareness",
    groupLabel: "Security Awareness",
    icon: "AlertDiamondIcon",
    title: "Phishing Simulation",
    tagline: "Practice on us, so the real thing feels familiar.",
    story:
      "We send your team realistic but harmless phishing messages written around your business: invoices, delivery notices, HR updates. Anyone who clicks lands on a short, friendly lesson instead of a reprimand. Over time you see who reports threats, how fast, and where extra coaching helps.",
    highlights: [
      "Campaigns built around your company, tools and tone",
      "Instant micro-lessons for people who click",
      "Reporting rate tracked alongside click rate",
      "Clear trend reports for management",
    ],
  },
  {
    id: "interactive-awareness-training",
    pillar: "cybersecurity",
    group: "awareness",
    groupLabel: "Security Awareness",
    icon: "PuzzleIcon",
    title: "Interactive Awareness Training",
    tagline: "Learning that feels like a game, and sticks like one.",
    story:
      "Staff forget lectures within days. Our programs use short challenges, spot-the-scam rounds and scenario choices so people learn by deciding, not by sitting. Content is split by role, so finance sees invoice fraud, developers see secret leaks, and managers see impersonation.",
    highlights: [
      "Short role-based modules instead of one long course",
      "Scenarios, quizzes and team leaderboards",
      "Topics include phishing, passwords, safe data sharing, remote work and AI tool use",
      "Completion records for audit and compliance",
    ],
  },

  // 2. SOFTWARE DEVELOPMENT SERVICES
  {
    id: "secure-web-applications",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "DashboardBrowsingIcon",
    title: "Secure Web Applications",
    tagline: "Built by the people who know how websites get broken.",
    story:
      "Customer portals, dashboards, booking platforms, SaaS products: we build them on modern frameworks with login, roles, data protection and logging designed in from the first sprint. Before launch, a separate tester attacks the finished product.",
    highlights: [
      "Planning, UI/UX design, front end and back end in one team",
      "Safe login, permissions and session handling by default",
      "A pre-launch security test is included in the plan",
      "Clean documentation and a proper handover",
    ],
  },
  {
    id: "mobile-apps",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "SquareLock02Icon",
    title: "Mobile Apps",
    tagline: "Small screen, big attack surface.",
    story:
      "Phones are lost, rooted and reverse engineered. We build Android and iOS apps that keep sensitive data safe on the device, talk to your servers over protected channels, and resist tampering.",
    highlights: [
      "Native or cross-platform, chosen for your use case",
      "Secure storage, certificate pinning and tamper checks",
      "Store-submission support",
      "Mobile security testing before release",
    ],
  },
  {
    id: "apis-and-backend-systems",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "ApiIcon",
    title: "APIs and Backend Systems",
    tagline: "The part users never see is the part attackers go for.",
    story:
      "Behind every app sits an API that decides who sees what. We design fast, well-documented backends with strict access rules, input validation, rate limiting and an audit trail, so a clever request can't pull someone else's records.",
    highlights: [
      "REST and GraphQL design with clear documentation",
      "Per-user and per-role access control enforced on the server",
      "Payment, messaging and third-party integrations",
      "Monitoring and audit logs from day one",
    ],
  },
  {
    id: "ai-and-llm-applications",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "WorkflowCircle02Icon",
    title: "AI and LLM Applications",
    tagline: "Assistants that help your customers without oversharing.",
    story:
      "We build chatbots, knowledge assistants and workflow automations that connect to your real data, and we protect them against prompt injection, data leakage and misuse. Each customer only ever sees their own information.",
    highlights: [
      "Custom assistants, document Q&A and process automation",
      "RAG systems with per-user permission checks",
      "Guardrails, output filtering and usage monitoring",
      "Adversarial testing before launch, using our AI pen test team",
    ],
  },
  {
    id: "cloud-and-devsecops",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "Layers01Icon",
    title: "Cloud and DevSecOps",
    tagline: "Ship weekly. Sleep nightly.",
    story:
      "Fast releases are safe only when checks run automatically. We build deployment pipelines that scan code, dependencies and secrets on every change, and cloud environments defined as code so they are repeatable and hardened.",
    highlights: [
      "AWS, Azure and Google Cloud setups",
      "CI/CD with automated security gates",
      "Infrastructure as code and hardened baselines",
      "Alerts that tell you something is wrong before customers do",
    ],
  },
  {
    id: "website-build-repair-hardening",
    pillar: "development",
    group: "development",
    groupLabel: "Software Development",
    icon: "Database02Icon",
    title: "Website Build, Repair and Hardening",
    tagline: "Beautiful sites that can take a punch.",
    story:
      "From business websites and WordPress stores to hacked sites that need rescuing, we design, repair and protect them. We clean malware, fix redirects, close the holes that let attackers in, and set up upkeep so it stays fixed.",
    highlights: [
      "Custom design, build and content setup",
      "Malware removal and recovery for compromised sites",
      "Speed, SEO and security improvements",
      "Monthly maintenance and monitoring plans",
    ],
  },

  // 3. TRAINING
  {
    id: "cybersecurity-digital-forensics",
    pillar: "training",
    group: "training",
    groupLabel: "Training",
    icon: "FingerPrintScanIcon",
    title: "Cybersecurity and Digital Forensics Program",
    tagline: "From curious to capable, one lab at a time.",
    story:
      "A structured, hands-on course for colleges and career starters. Learners build a small network, attack it, detect the intrusion, and then investigate the evidence like a forensic analyst. By the end they have worked through a complete incident from both sides.",
    highlights: [
      "Networking, threats and tooling fundamentals",
      "Attack and defense labs in a private practice environment",
      "Evidence collection and forensic analysis exercises",
      "Flexible length, from intensive workshops to a multi-week course, with a certificate",
    ],
  },
  {
    id: "ethical-hacking-bootcamp",
    pillar: "training",
    group: "training",
    groupLabel: "Training",
    icon: "ShieldKeyIcon",
    title: "Ethical Hacking Bootcamp",
    tagline: "Learn to think like the person you're defending against.",
    story:
      "An intensive, practical bootcamp covering reconnaissance, exploitation and reporting. Participants work through capture-the-flag challenges that mirror real vulnerabilities, then learn how to write findings that get fixed.",
    highlights: [
      "Web, network and Active Directory attack basics",
      "Challenge-style labs with increasing difficulty",
      "Professional methodology and report writing",
      "Ideal for students, IT staff and aspiring testers",
    ],
  },
  {
    id: "secure-coding-sdlc",
    pillar: "training",
    group: "training",
    groupLabel: "Training",
    icon: "CubeIcon",
    title: "Secure Coding and Secure SDLC for Developers",
    tagline: "Fewer bugs reach production when developers know how they're exploited.",
    story:
      "Developers first exploit a deliberately vulnerable application, then fix it. That swap of seats teaches more than any checklist. The program also walks through security activities in every phase of the lifecycle, from requirements to release.",
    highlights: [
      "Threat modeling and secure design workshops",
      "OWASP Top 10 hands-on exploitation and fixing",
      "Code review habits and pipeline security basics",
      "Examples in your own languages and frameworks",
    ],
  },
  {
    id: "ai-llm-security-workshop",
    pillar: "training",
    group: "training",
    groupLabel: "Training",
    icon: "AiBookIcon",
    title: "AI and LLM Security Workshop",
    tagline: "Break an AI model before it breaks your reputation.",
    story:
      "Participants attack a purpose-built AI assistant to see prompt injection, data leakage and tool abuse first-hand, then apply defenses and test again. A clear starting point for any team deploying AI.",
    highlights: [
      "How AI systems are attacked, explained through live demos",
      "Hands-on lab with a vulnerable assistant and a hardened one",
      "Policies and practical guardrails for safe AI adoption",
    ],
  },
  {
    id: "corporate-security-programs",
    pillar: "training",
    group: "training",
    groupLabel: "Training",
    icon: "GroupLayersIcon",
    title: "Corporate Security Programs",
    tagline: "One program, tuned for each audience in your company.",
    story:
      "We design sessions for executives, IT teams, developers and general staff, so each group gets what it needs and nothing it doesn't. Delivered at your office or online.",
    highlights: [
      "Short needs assessment before we build the curriculum",
      "Onsite and virtual options",
      "Knowledge checks and a summary report for leadership",
    ],
  },
];

export const CONTRAST_INDUSTRIES = [
  {
    id: "saas",
    tag: "SaaS & AI Products",
    title: "Multi-tenant portals & LLM apps",
    summary:
      "Threat-modeled web apps, per-user RAG permissions, and pre-launch pen testing so one tenant never sees another's data.",
  },
  {
    id: "retail",
    tag: "Retail & eCommerce",
    title: "Storefronts, payments & admin paths",
    summary:
      "Eliminating forgotten staging logins, payment logic flaws, and WordPress compromises before attackers chain them together.",
  },
  {
    id: "cloud",
    tag: "Cloud & Engineering",
    title: "AWS, Azure, GCP & CI/CD pipelines",
    summary:
      "Closing permissive checkboxes, hardcoded secrets, and lateral movement paths while giving developers fixes they can paste into PRs.",
  },
  {
    id: "enterprise",
    tag: "Growing Teams & Campuses",
    title: "ISO 27001, vCISO & live-lab training",
    summary:
      "Audit-ready security programs, live inbox attack demos, and hands-on forensics bootcamps built by active security practitioners.",
  },
];
