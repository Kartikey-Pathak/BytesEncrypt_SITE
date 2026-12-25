export const PILLARS = [
  {
    id: "cybersecurity",
    number: "01",
    label: "Cyber Security",
    title: "Cyber Security",
    href: "/services/cyber-security",
    count: "11",
    shortDesc:
      "Penetration testing, red teaming, AI security, cloud hardening, ISO 27001, and awareness.",
    summary:
      "Offensive security testing, cloud hardening, ISO 27001 consulting, vCISO leadership, and live-action awareness.",
  },
  {
    id: "development",
    number: "02",
    label: "Software Development",
    title: "Software Development",
    href: "/software-development",
    count: "06",
    shortDesc:
      "Secure web apps, mobile apps, APIs, LLM systems, DevSecOps pipelines, and recovery.",
    summary:
      "Security-first web apps, mobile apps, APIs, AI/LLM systems, and DevSecOps pipelines built with threat modeling from day one.",
  },
  {
    id: "training",
    number: "03",
    label: "Training",
    title: "Training",
    href: "/training",
    count: "05",
    shortDesc:
      "Live attack, defense, secure coding, AI security, and digital forensics workshops.",
    summary:
      "Live-lab security programs where teams and students attack, defend, and investigate real systems.",
  },
];

export const CYBER_GROUPS = [
  { id: "all", label: "All Services" },
  { id: "offensive-security", label: "Offensive Security" },
  { id: "cloud-security", label: "Cloud Security" },
  { id: "security-consulting", label: "Security Consulting" },
  { id: "security-awareness", label: "Security Awareness" },
];

export const CYBER_SERVICES = [
  {
    id: "penetration-testing",
    title: "Penetration Testing",
    category: "Offensive Security",
    categoryId: "offensive-security",
    tagline: "Your scanner says green. We say prove it.",
    shortDescription:
      "We map your applications, APIs, and networks, then attack them the way a motivated stranger would—with replayable proof for every finding.",
    description:
      "A retail client once passed every automated scan, yet a forgotten staging login and a predictable password reset link gave us admin access in under two hours. That gap, between what tools report and what a patient human can chain together, is where we work. We map your applications, APIs and networks, then attack them the way a motivated stranger would, and show you each step on screen.",
    highlights: [
      "Every finding comes with a replayable proof, not a vague severity label",
      "Business-impact notes: what an attacker could actually take or change",
      "Fix guidance written for the developer who will do the work",
      "One free retest once you have patched",
    ],
    icon: "bug",
  },
  {
    id: "red-teaming",
    title: "Red Teaming",
    category: "Offensive Security",
    categoryId: "offensive-security",
    tagline:
      "One goal. No rules for the attacker. Your team gets a real fire drill.",
    shortDescription:
      "Adversarial simulations targeting your crown jewels—followed by an hour-by-hour replay and joint detection workshop.",
    description:
      'Penetration tests ask "what is vulnerable?". A red team asks "could someone reach your crown jewels without you noticing?". We pick a target such as payroll data, source code or a production database, then use phishing, stolen credentials and quiet lateral movement to get there. Your security team defends as usual, and afterward we sit down together and replay the attack hour by hour.',
    highlights: [
      "A single agreed objective and clear rules of engagement",
      "A minute-by-minute attack story your leadership can follow",
      "Honest scoring of what your team spotted, missed and how fast they reacted",
      "A joint workshop that turns the exercise into better detection",
    ],
    icon: "target",
  },
  {
    id: "vulnerability-scanning",
    title: "Vulnerability Scanning",
    category: "Offensive Security",
    categoryId: "offensive-security",
    tagline: "Weaknesses don't wait for your annual audit.",
    shortDescription:
      "Scheduled scans across servers, websites, and cloud assets—manually validated to remove noise and rank what is truly urgent.",
    description:
      "A server that was safe in January can be exposed by March. We run scheduled scans across your servers, websites and cloud assets, then do what the scanner can't: remove the noise and rank what is truly urgent. You get a short, ordered fix list instead of a 400-page export.",
    highlights: [
      "Weekly, monthly or quarterly rhythm based on how fast you change",
      "Manual validation so your team never chases false alarms",
      "A simple trend view: are you getting safer or just busier?",
      "Patch priorities explained in plain language",
    ],
    icon: "radar",
  },
  {
    id: "ai-penetration-testing",
    title: "AI Penetration Testing",
    category: "Offensive Security",
    categoryId: "offensive-security",
    tagline:
      "Your chatbot has access to real data. Let us talk to it first.",
    shortDescription:
      "Adversarial testing for AI assistants, RAG pipelines, vector stores, and agent permissions against prompt injection and data leakage.",
    description:
      "An AI assistant that can read documents, query databases or call tools is a new kind of door into your business. We try to talk it into leaking another customer's data, ignoring its instructions, or using a tool it should never touch. We also test the hidden layers: your document store, retrieval filters and the permissions your agent runs with.",
    highlights: [
      "Prompt injection, jailbreaks and instruction-hijacking attempts",
      "Checks that one user can never see another user's data",
      "Review of RAG pipelines, vector stores and agent permissions",
      "Findings mapped to the OWASP Top 10 for LLM Applications",
    ],
    icon: "cpu",
  },
  {
    id: "secure-code-review",
    title: "Secure Code Review",
    category: "Offensive Security",
    categoryId: "offensive-security",
    tagline: "Read the code the way an attacker reads it.",
    shortDescription:
      "Deep manual review of authentication, access control, input handling, and business logic—with line-level fixes for your engineers.",
    description:
      "Most serious bugs are visible long before launch, if someone reads with an attacker's eyes. We follow how data enters your application, where it is trusted when it shouldn't be, and how secrets and permissions are handled. Static tools give us a head start; human judgment finds the logic flaws they miss.",
    highlights: [
      "Focus on authentication, access control, input handling and cryptography",
      "Line-level fixes your developers can paste into a pull request",
      "Optional walkthrough call with your engineers",
      "Works on any mainstream language or framework",
    ],
    icon: "code",
  },
  {
    id: "cloud-security",
    title: "Cloud Security",
    category: "Cloud Security",
    categoryId: "cloud-security",
    tagline: "The breach usually starts with a checkbox.",
    shortDescription:
      "Attacker-perspective reviews of AWS, Azure, and Google Cloud permissions, storage, network exposure, and logging.",
    description:
      "A storage bucket set to public, an access key left in a repository, a role that can do far more than it should: cloud incidents are rarely clever, they are small and avoidable. We review your AWS, Azure or Google Cloud setup from the attacker's side, find the shortcuts to your data, and give you a hardening plan ordered by how quickly it reduces risk.",
    highlights: [
      "Identity and permission review focused on least privilege",
      "Network exposure, storage, database and secrets checks",
      "Logging and alerting: would you notice if someone got in?",
      "A prioritized roadmap with quick wins first",
    ],
    icon: "cloud",
  },
  {
    id: "isms-iso-27001",
    title: "ISMS / ISO 27001",
    category: "Security Consulting",
    categoryId: "security-consulting",
    tagline: "Certification without the paperwork maze.",
    shortDescription:
      "Practical scope definition, risk treatment, and lean policies that prepare your team for ISO 27001 audit day—and work every day after.",
    description:
      "Customers increasingly ask one question before signing: are you ISO 27001 certified? We take you there in plain steps. We define what is in scope, assess risks, write only the policies you will actually follow, and prepare your team for the auditor. The goal is a management system that works on a normal Tuesday, not just on audit day.",
    highlights: [
      "Gap assessment and honest readiness score",
      "Risk register and treatment plan",
      "Practical policies, procedures and evidence templates",
      "Internal audit and audit-day support",
    ],
    icon: "fileCheck",
  },
  {
    id: "virtual-ciso",
    title: "Virtual CISO",
    category: "Security Consulting",
    categoryId: "security-consulting",
    tagline: "A seasoned security leader, on your schedule.",
    shortDescription:
      "Monthly executive security leadership covering your roadmap, customer security questionnaires, risk ownership, and incident readiness.",
    description:
      "Growing companies face enterprise-level security questions long before they can justify a full-time executive. Our vCISO sits with your leadership each month, owns the security roadmap, answers customer questionnaires, and is the calm voice when something goes wrong.",
    highlights: [
      "Security strategy tied to your growth plans",
      "Policy, risk and compliance ownership",
      "Support for vendor reviews and customer security audits",
      "Incident readiness planning and leadership reporting",
    ],
    icon: "userShield",
  },
  {
    id: "live-attack-demonstration",
    title: "Live Attack Demonstration",
    category: "Security Awareness",
    categoryId: "security-awareness",
    tagline:
      "Watch your own inbox get hacked. Then you'll never forget it.",
    shortDescription:
      "A 60 to 90 minute live staged attack showing how one click leads to a compromised laptop—leaving staff with memorable habits.",
    description:
      "Slides don't change habits, but watching a laptop get taken over in five minutes does. In this live session our team stages the attack on stage: a convincing email, one click, and then the attacker's screen is projected for everyone. Staff leave with a few simple habits and a healthy respect for the pause before clicking.",
    highlights: [
      "60 to 90 minute live show, tailored to your industry",
      "Real techniques, safely run in a controlled setup",
      "Takeaways everyone remembers: three habits, not thirty rules",
      "Open Q&A with the people doing the hacking",
    ],
    icon: "terminal",
  },
  {
    id: "phishing-simulation",
    title: "Phishing Simulation",
    category: "Security Awareness",
    categoryId: "security-awareness",
    tagline: "Practice on us, so the real thing feels familiar.",
    shortDescription:
      "Realistic, harmless phishing campaigns tailored to your company tools and tone, paired with instant friendly micro-lessons.",
    description:
      "We send your team realistic but harmless phishing messages written around your business: invoices, delivery notices, HR updates. Anyone who clicks lands on a short, friendly lesson instead of a reprimand. Over time you see who reports threats, how fast, and where extra coaching helps.",
    highlights: [
      "Campaigns built around your company, tools and tone",
      "Instant micro-lessons for people who click",
      "Reporting rate tracked alongside click rate",
      "Clear trend reports for management",
    ],
    icon: "mail",
  },
  {
    id: "interactive-awareness-training",
    title: "Interactive Awareness Training",
    category: "Security Awareness",
    categoryId: "security-awareness",
    tagline: "Learning that feels like a game, and sticks like one.",
    shortDescription:
      "Short, role-based challenges, spot-the-scam rounds, and scenario choices tailored for finance, developers, and managers.",
    description:
      "Staff forget lectures within days. Our programs use short challenges, spot-the-scam rounds and scenario choices so people learn by deciding, not by sitting. Content is split by role, so finance sees invoice fraud, developers see secret leaks, and managers see impersonation.",
    highlights: [
      "Short role-based modules instead of one long course",
      "Scenarios, quizzes and team leaderboards",
      "Topics include phishing, passwords, safe data sharing, remote work and AI tool use",
      "Completion records for audit and compliance",
    ],
    icon: "game",
  },
];

export const WHY_BYTES_ENCRYPT = [
  {
    title: "Replayable proof of findings",
    description:
      "Every finding comes with a replayable proof and step-by-step walkthrough—never a vague severity label or raw scanner dump.",
  },
  {
    title: "Business-impact explanations",
    description:
      "We translate technical weaknesses into clear business-impact notes: what an attacker could actually reach, take, or change.",
  },
  {
    title: "Developer-friendly remediation",
    description:
      "Fix guidance is written for the engineer who will do the work, including line-level pull request suggestions and walkthrough calls.",
  },
  {
    title: "Practical security testing",
    description:
      "Human-led testing finds the chained logic flaws, forgotten staging logins, and permission gaps automated tools miss.",
  },
  {
    title: "Strategy aligned with business",
    description:
      "From ISO 27001 readiness to vCISO leadership, controls are built to work on a normal Tuesday—not just on audit day.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Understand the business, systems, crown jewels, and security requirements before touching a tool.",
  },
  {
    step: "02",
    title: "Assess",
    description:
      "Identify weaknesses across applications, cloud setups, code, or human workflows and evaluate real risks.",
  },
  {
    step: "03",
    title: "Prioritize",
    description:
      "Explain the findings in plain language with replayable proof and recommend practical, ordered fixes.",
  },
  {
    step: "04",
    title: "Improve",
    description:
      "Help your team implement improvements, tune detection, and validate remediation with a retest.",
  },
];

export const SOFTWARE_SERVICES = [
  {
    id: "secure-web-applications",
    title: "Web Applications",
    category: "Software Development",
    icon: "globe",
    tagline: "Custom customer portals, dashboards, and SaaS platforms built to scale.",
    shortDescription:
      "Customer portals, internal dashboards, booking platforms, and multi-tenant SaaS products built with React, Next.js, TypeScript, clean UI/UX, and full source-code ownership.",
    highlights: [
      "Product discovery, UI/UX wireframing, and responsive frontend design.",
      "Full-stack React, Next.js, and relational database engineering.",
      "Third-party CRM, payment, and SaaS workflow integrations.",
      "Automated QA testing, documentation, and structured handover.",
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    category: "Software Development",
    icon: "mobile",
    tagline: "Native and cross-platform iOS and Android apps built for daily reliability.",
    shortDescription:
      "Build polished iOS and Android applications using Swift, Kotlin, React Native, or Flutter with smooth animations, offline sync, and guided App Store and Play Store publishing.",
    highlights: [
      "Native (Swift, Kotlin) and cross-platform (React Native, Flutter) development.",
      "Offline persistence, local caching, and push notifications.",
      "Multi-device QA and frame-rate performance tuning.",
      "App Store and Google Play submission support.",
    ],
  },
  {
    id: "apis-backend-systems",
    title: "APIs and Backend Systems",
    category: "Software Development",
    icon: "code",
    tagline: "Fast, scalable server architecture and clean APIs powering your products.",
    shortDescription:
      "Design high-throughput REST and GraphQL backend systems with clean OpenAPI documentation, tuned database schemas, background queues, payment gateways, and production telemetry.",
    highlights: [
      "REST and GraphQL API engineering with OpenAPI documentation.",
      "Scalable database modeling, Redis caching, and worker queues.",
      "Payment, CRM, messaging, and webhook integrations.",
      "Structured logging and performance monitoring.",
    ],
  },
  {
    id: "ai-llm-applications",
    title: "AI and LLM Applications",
    category: "Software Development",
    icon: "cpu",
    tagline: "Practical chatbots, semantic search, and workflow automation connected to your data.",
    shortDescription:
      "Build custom AI copilots, semantic document search, RAG pipelines, and workflow automations connected cleanly to your internal tools, knowledge bases, and customer products.",
    highlights: [
      "Custom AI assistants, copilots, and internal document Q&A.",
      "Hybrid RAG retrieval pipelines with verifiable source citations.",
      "Multi-model orchestration and CRM/ticket workflow automation.",
      "Quality eval suites, latency caching, and token cost tracking.",
    ],
  },
  {
    id: "cloud-devsecops",
    title: "Cloud and DevOps",
    category: "Software Development",
    icon: "cloud",
    tagline: "Automated deployment pipelines and scalable cloud infrastructure.",
    shortDescription:
      "Design scalable AWS, Microsoft Azure, and Google Cloud environments paired with Infrastructure as Code, Docker and Kubernetes containers, and automated CI/CD release pipelines.",
    highlights: [
      "AWS, Microsoft Azure, and Google Cloud architecture and migration.",
      "Automated CI/CD build, test, and zero-downtime deployment pipelines.",
      "Infrastructure as Code (Terraform) and container orchestration.",
      "Centralized metrics, autoscaling, and uptime alerts.",
    ],
  },
  {
    id: "website-build-repair-hardening",
    title: "Website Build, Repair and Maintenance",
    category: "Software Development",
    icon: "hardening",
    tagline: "Fast, reliable business websites built cleanly and maintained long-term.",
    shortDescription:
      "Design, build, repair, and maintain custom business websites, landing pages, and WordPress or headless CMS storefronts engineered for Core Web Vitals speed and technical SEO.",
    highlights: [
      "Custom responsive website design, Next.js, and CMS development.",
      "Broken layout fixes, CMS troubleshooting, and plugin repair.",
      "Core Web Vitals speed optimization and technical SEO.",
      "Monthly updates, automated backups, and uptime care plans.",
    ],
  },
];

export const TRAINING_PROGRAMS = [
  {
    id: "cybersecurity-digital-forensics",
    title: "Cybersecurity and Digital Forensics Program",
    category: "Training Program",
    icon: "shield",
    tagline: "From curious to capable, one lab at a time.",
    shortDescription:
      "A structured, hands-on program for colleges and career starters. Participants build a small network, practice attack detection and investigate digital evidence through practical forensic exercises.",
    highlights: [
      "Networking, threats and security tooling fundamentals.",
      "Attack and defense labs in a private practice environment.",
      "Evidence collection and forensic analysis exercises.",
      "Flexible duration, from intensive workshops to multi-week programs, with a certificate.",
    ],
  },
  {
    id: "ethical-hacking-bootcamp",
    title: "Ethical Hacking Bootcamp",
    category: "Training Program",
    icon: "terminal",
    tagline: "Learn to think like the person you're defending against.",
    shortDescription:
      "An intensive practical bootcamp covering reconnaissance, vulnerability exploitation concepts and professional security reporting through controlled labs and capture-the-flag challenges.",
    highlights: [
      "Web, network and Active Directory security fundamentals.",
      "Challenge-based labs with increasing difficulty.",
      "Professional security methodology and report writing.",
      "Suitable for students, IT professionals and aspiring penetration testers.",
    ],
  },
  {
    id: "secure-coding-secure-sdlc",
    title: "Secure Coding and Secure SDLC for Developers",
    category: "Training Program",
    icon: "book",
    tagline:
      "Fewer bugs reach production when developers know how they're exploited.",
    shortDescription:
      "A practical developer training program where participants learn to identify vulnerabilities in intentionally vulnerable applications, fix them and integrate security throughout the software development lifecycle.",
    highlights: [
      "Threat modeling and secure design workshops.",
      "OWASP Top 10 practical exercises and remediation.",
      "Secure code review and pipeline security fundamentals.",
      "Examples based on participants' programming languages and frameworks.",
    ],
  },
  {
    id: "ai-llm-security-workshop",
    title: "AI and LLM Security Workshop",
    category: "Training Program",
    icon: "cpu",
    tagline: "Break an AI model before it breaks your reputation.",
    shortDescription:
      "Participants explore AI security through controlled demonstrations and hands-on exercises involving prompt injection, data leakage and tool misuse, followed by defensive implementation and testing.",
    highlights: [
      "AI security attack concepts explained through live demonstrations.",
      "Hands-on labs using vulnerable and hardened AI assistants.",
      "Practical security policies and guardrails for safe AI adoption.",
    ],
  },
  {
    id: "corporate-security-programs",
    title: "Corporate Security Programs",
    category: "Training Program",
    icon: "users",
    tagline: "One program, tuned for each audience in your company.",
    shortDescription:
      "Customized cybersecurity training for executives, IT teams, developers and general employees. Programs can be delivered onsite or online according to organizational requirements.",
    highlights: [
      "Initial training needs assessment.",
      "Customized role-based training curriculum.",
      "Onsite and virtual delivery options.",
      "Knowledge assessments and management summary reports.",
    ],
  },
];

export const SERVICES = [
  ...CYBER_SERVICES.map((item) => ({
    ...item,
    pillar: "cybersecurity",
    story: item.description || item.shortDescription,
  })),
  ...SOFTWARE_SERVICES.map((item) => ({
    ...item,
    pillar: "development",
    story: item.shortDescription,
  })),
  ...TRAINING_PROGRAMS.map((item) => ({
    ...item,
    pillar: "training",
    story: item.shortDescription,
  })),
];
