export const FLOW_COLUMNS = [
  {
    id: "assets",
    step: "1",
    title: "ASSETS",
    subtitle: "Client infrastructure being protected",
  },
  {
    id: "vectors",
    step: "2",
    title: "THREAT VECTORS",
    subtitle: "Attack surfaces and entry points",
  },
  {
    id: "analysis",
    step: "3",
    title: "ANALYSIS",
    subtitle: "Security assessment layer",
  },
  {
    id: "defense",
    step: "4",
    title: "DEFENSE",
    subtitle: "Bytes Encrypt response services",
  },
];

export const FLOW_NODES = [
  // 01. ASSETS — client infrastructure being protected
  {
    id: "web-apps",
    column: "assets",
    title: "Web Applications",
    meta: "12 apps · 38.4 GB",
    badge: "RSK 74",
    badgeTone: "amber",
    borderTone: "amber",
    iconKey: "globe",
    infoDescription:
      "12 client-facing web applications assessed across staging and production. Risk score 74.",
  },
  {
    id: "api-endpoints",
    column: "assets",
    title: "API Endpoints",
    meta: "86 routes · 14.2 GB",
    badge: "RSK 61",
    badgeTone: "amber",
    borderTone: "amber",
    iconKey: "server",
    infoDescription:
      "86 REST and GraphQL API routes under continuous security monitoring. Risk score 61.",
  },
  {
    id: "cloud-infra",
    column: "assets",
    title: "Cloud Infrastructure",
    meta: "3 providers · 210 GB",
    badge: "RSK 55",
    badgeTone: "amber",
    borderTone: "amber",
    iconKey: "cloud",
    infoDescription:
      "AWS, Azure and GCP environments audited for misconfigurations. Risk score 55.",
  },
  {
    id: "mobile-apps",
    column: "assets",
    title: "Mobile Apps",
    meta: "4 apps · 6.8 GB",
    badge: "RSK 68",
    badgeTone: "amber",
    borderTone: "amber",
    iconKey: "laptop",
    infoDescription:
      "4 iOS and Android applications tested for storage leaks, tampering and API security. Risk score 68.",
  },
  {
    id: "ai-systems",
    column: "assets",
    title: "AI / LLM Systems",
    meta: "3 agents · 22.1 GB",
    badge: "RSK 82",
    badgeTone: "amber",
    borderTone: "amber",
    iconKey: "network",
    infoDescription:
      "3 AI assistants and RAG pipelines assessed for prompt injection and data leakage. Risk score 82.",
  },
  {
    id: "internal-network",
    column: "assets",
    title: "Internal Network",
    meta: "142 hosts · 1.2 TB",
    badge: "RSK 47",
    badgeTone: "emerald",
    borderTone: "amber",
    iconKey: "database",
    infoDescription:
      "Internal network spanning 142 hosts across 3 VLANs. Risk score 47, lowest among all asset groups.",
  },

  // 02. THREAT VECTORS — attack surfaces and entry points
  {
    id: "injection-attacks",
    column: "vectors",
    title: "Injection Attacks",
    meta: "SQLi · XSS · SSTI",
    badge: "CRIT",
    badgeTone: "cyan",
    borderTone: "cyan",
    iconKey: "bug",
    infoDescription:
      "SQL injection, cross-site scripting and template injection vectors targeting web applications and APIs.",
  },
  {
    id: "auth-bypass",
    column: "vectors",
    title: "Auth Bypass",
    meta: "IDOR · broken access",
    badge: "HIGH",
    badgeTone: "cyan",
    borderTone: "cyan",
    iconKey: "danger",
    infoDescription:
      "Authentication and authorization weaknesses including IDOR, privilege escalation and session flaws.",
  },
  {
    id: "phishing-social",
    column: "vectors",
    title: "Phishing / Social",
    meta: "email · vishing · pretexting",
    badge: "HIGH",
    badgeTone: "cyan",
    borderTone: "cyan",
    iconKey: "target",
    infoDescription:
      "Social engineering vectors tested through phishing simulations and red team campaigns.",
  },
  {
    id: "misconfig",
    column: "vectors",
    title: "Misconfigurations",
    meta: "cloud · IAM · secrets",
    badge: "MED",
    badgeTone: "cyan",
    borderTone: "cyan",
    iconKey: "scan",
    infoDescription:
      "Cloud misconfigurations, exposed secrets and overly permissive IAM roles across infrastructure.",
  },
  {
    id: "prompt-injection",
    column: "vectors",
    title: "Prompt Injection",
    meta: "jailbreak · data leak",
    badge: "CRIT",
    badgeTone: "cyan",
    borderTone: "cyan",
    iconKey: "bug",
    infoDescription:
      "AI-specific attack vectors including prompt injection, jailbreaks and RAG data exfiltration.",
  },

  // 03. ANALYSIS — security assessment layer
  {
    id: "offensive-testing",
    column: "analysis",
    title: "Offensive Testing",
    meta: "247 findings",
    borderTone: "amber",
    iconKey: "radar",
    infoDescription:
      "247 findings from penetration testing, red teaming and vulnerability scanning campaigns.",
  },
  {
    id: "code-review",
    column: "analysis",
    title: "Code Review",
    meta: "89 issues",
    borderTone: "amber",
    iconKey: "audit",
    infoDescription:
      "89 code-level security issues identified through manual secure code review.",
  },
  {
    id: "compliance-audit",
    column: "analysis",
    title: "Compliance Audit",
    meta: "ISO 27001",
    borderTone: "amber",
    iconKey: "shield",
    infoDescription:
      "ISMS gap assessment and ISO 27001 compliance audit across organizational controls.",
  },

  // 04. DEFENSE — Bytes Encrypt response services
  {
    id: "svc-pentest",
    column: "defense",
    title: "Penetration Testing",
    meta: "142 vulns patched",
    badge: "SLA 24h",
    badgeTone: "emerald",
    borderTone: "slate",
    iconKey: "radar",
    infoDescription:
      "142 vulnerabilities remediated with replayable proof-of-concept and free retest included.",
  },
  {
    id: "svc-redteam",
    column: "defense",
    title: "Red Teaming",
    meta: "3 campaigns",
    badge: "SLA 48h",
    badgeTone: "emerald",
    borderTone: "slate",
    iconKey: "target",
    infoDescription:
      "3 objective-based adversary simulation campaigns with minute-by-minute attack replay.",
  },
  {
    id: "svc-cloud-sec",
    column: "defense",
    title: "Cloud Security",
    meta: "18 controls hardened",
    badge: "SLA 24h",
    badgeTone: "emerald",
    borderTone: "slate",
    iconKey: "cloud",
    infoDescription:
      "18 cloud controls hardened across identity, storage, network and logging configurations.",
  },
  {
    id: "svc-code-review",
    column: "defense",
    title: "Secure Code Review",
    meta: "89 fixes deployed",
    badge: "SLA 72h",
    badgeTone: "emerald",
    borderTone: "slate",
    iconKey: "encrypt",
    infoDescription:
      "89 code-level fixes delivered with line-level guidance for each vulnerability.",
  },
  {
    id: "svc-vciso",
    column: "defense",
    title: "Virtual CISO",
    meta: "strategy · roadmap",
    badge: "ACTIVE",
    badgeTone: "emerald",
    borderTone: "slate",
    iconKey: "shield",
    infoDescription:
      "On-demand security leadership covering strategy, compliance, vendor reviews and incident readiness.",
  },
  {
    id: "svc-awareness",
    column: "defense",
    title: "Security Awareness",
    meta: "phishing sim · training",
    badge: "SLA 48h",
    badgeTone: "amber",
    borderTone: "slate",
    iconKey: "firewall",
    infoDescription:
      "Phishing simulations, live attack demos and role-based interactive training programmes.",
  },
];

export const FLOW_EDGES = [
  // Group A: Assets -> Threat Vectors
  { id: "wa-inj", from: "web-apps", to: "injection-attacks", delaySeconds: 0 },
  { id: "wa-auth", from: "web-apps", to: "auth-bypass", delaySeconds: -0.6 },
  { id: "api-inj", from: "api-endpoints", to: "injection-attacks", delaySeconds: -0.3 },
  { id: "api-auth", from: "api-endpoints", to: "auth-bypass", delaySeconds: -1.1 },
  { id: "cl-misc", from: "cloud-infra", to: "misconfig", delaySeconds: -0.4 },
  { id: "cl-auth", from: "cloud-infra", to: "auth-bypass", delaySeconds: -1.5 },
  { id: "mob-inj", from: "mobile-apps", to: "injection-attacks", delaySeconds: -0.8 },
  { id: "mob-ph", from: "mobile-apps", to: "phishing-social", delaySeconds: -1.7 },
  { id: "ai-pi", from: "ai-systems", to: "prompt-injection", delaySeconds: -0.2 },
  { id: "ai-misc", from: "ai-systems", to: "misconfig", delaySeconds: -1.3 },
  { id: "net-ph", from: "internal-network", to: "phishing-social", delaySeconds: -0.5 },
  { id: "net-misc", from: "internal-network", to: "misconfig", delaySeconds: -1.4 },

  // Group B: Threat Vectors -> Analysis
  { id: "inj-off", from: "injection-attacks", to: "offensive-testing", delaySeconds: -0.2 },
  { id: "inj-cr", from: "injection-attacks", to: "code-review", delaySeconds: -0.9 },
  { id: "auth-off", from: "auth-bypass", to: "offensive-testing", delaySeconds: -0.4 },
  { id: "auth-comp", from: "auth-bypass", to: "compliance-audit", delaySeconds: -1.2 },
  { id: "ph-off", from: "phishing-social", to: "offensive-testing", delaySeconds: -0.1 },
  { id: "ph-comp", from: "phishing-social", to: "compliance-audit", delaySeconds: -1.6 },
  { id: "misc-off", from: "misconfig", to: "offensive-testing", delaySeconds: -0.7 },
  { id: "misc-comp", from: "misconfig", to: "compliance-audit", delaySeconds: -1.8 },
  { id: "pi-cr", from: "prompt-injection", to: "code-review", delaySeconds: -0.5 },
  { id: "pi-off", from: "prompt-injection", to: "offensive-testing", delaySeconds: -1.3 },

  // Group C: Analysis -> Defense
  { id: "off-pt", from: "offensive-testing", to: "svc-pentest", delaySeconds: -0.3 },
  { id: "off-rt", from: "offensive-testing", to: "svc-redteam", delaySeconds: -1.1 },
  { id: "off-cl", from: "offensive-testing", to: "svc-cloud-sec", delaySeconds: -0.6 },
  { id: "off-aw", from: "offensive-testing", to: "svc-awareness", delaySeconds: -0.2 },
  { id: "cr-scr", from: "code-review", to: "svc-code-review", delaySeconds: -0.9 },
  { id: "cr-pt", from: "code-review", to: "svc-pentest", delaySeconds: -1.4 },
  { id: "comp-vc", from: "compliance-audit", to: "svc-vciso", delaySeconds: -0.5 },
  { id: "comp-cl", from: "compliance-audit", to: "svc-cloud-sec", delaySeconds: -1.7 },
  { id: "comp-aw", from: "compliance-audit", to: "svc-awareness", delaySeconds: -0.8 },
  { id: "comp-rt", from: "compliance-audit", to: "svc-redteam", delaySeconds: -1.5 },
];

export function getConnectedRoute(startNodeId) {
  const nodeIds = new Set([startNodeId]);
  const edgeIds = new Set();

  const forwardQueue = [startNodeId];
  while (forwardQueue.length > 0) {
    const current = forwardQueue.shift();
    for (const edge of FLOW_EDGES) {
      if (edge.from === current) {
        edgeIds.add(edge.id);
        if (!nodeIds.has(edge.to)) {
          nodeIds.add(edge.to);
          forwardQueue.push(edge.to);
        }
      }
    }
  }

  const backwardQueue = [startNodeId];
  while (backwardQueue.length > 0) {
    const current = backwardQueue.shift();
    for (const edge of FLOW_EDGES) {
      if (edge.to === current) {
        edgeIds.add(edge.id);
        if (!nodeIds.has(edge.from)) {
          nodeIds.add(edge.from);
          backwardQueue.push(edge.from);
        }
      }
    }
  }

  return { nodeIds, edgeIds };
}
