import fs from "fs";
import path from "path";
import { createClient } from "@libsql/client";

const dbUrl = process.env.DATABASE_URL || "file:data/bytesencrypt.db";
if (dbUrl.startsWith("file:")) {
  const dir = path.dirname(path.resolve(process.cwd(), dbUrl.slice(5)));
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

const client = createClient({
  url: dbUrl,
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});

await client.executeMultiple(`
  CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    shortDescription TEXT NOT NULL,
    description TEXT NOT NULL,
    contentType TEXT NOT NULL CHECK(contentType IN ('image', 'video', 'iframe')),
    imageUrl TEXT,
    imageAlt TEXT,
    cloudinaryPublicId TEXT,
    videoUrl TEXT,
    iframeUrl TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
    seoTitle TEXT,
    metaDescription TEXT,
    primaryKeyword TEXT,
    secondaryKeywords TEXT,
    tags TEXT,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );
`);

for (const [col, type] of [
  ["seoTitle", "TEXT"],
  ["metaDescription", "TEXT"],
  ["primaryKeyword", "TEXT"],
  ["secondaryKeywords", "TEXT"],
  ["tags", "TEXT"],
]) {
  try {
    await client.execute({
      sql: `ALTER TABLE blogs ADD COLUMN ${col} ${type}`,
      args: [],
    });
  } catch {
    // Column already exists
  }
}

const ARTICLES = [
  {
    title: "Why Every Business Needs Regular Penetration Testing in 2026",
    slug: "why-every-business-needs-regular-penetration-testing-2026",
    shortDescription:
      "Automated scanners only check known signatures. Learn why regular manual penetration testing across web apps, APIs, and networks is essential to uncover chained business-logic risks before attackers do.",
    seoTitle:
      "Why Every Business Needs Regular Penetration Testing in 2026 | Bytes Encrypt",
    metaDescription:
      "Discover why automated scanners miss chained attack paths and how regular web, API, and network penetration testing with replayable proof protects your business.",
    primaryKeyword: "regular penetration testing",
    secondaryKeywords:
      "web application penetration testing, API penetration testing, network penetration testing, vulnerability scanning, security retesting",
    tags: "Penetration Testing, Offensive Security, Vulnerability Scanning, API Security",
    contentType: "image",
    imageUrl: "/cyber-security-audit.jpg",
    imageAlt:
      "Cybersecurity professional reviewing web application and API vulnerability assessment findings",
    status: "published",
    description: `Modern businesses ship code faster than ever. New customer portals, third-party integrations, cloud services, and internal APIs go live every week. Yet many organizations still rely on a once-a-year automated scan to confirm that their systems are safe. When every dashboard indicator turns green, teams assume they are protected.

In practice, automated green checkmarks rarely tell the full story. Understanding what **regular penetration testing** uncovers—and why human-led testing remains essential alongside scheduled scanning—can be the difference between catching a subtle flaw in staging and dealing with an avoidable incident in production.

## What Is Penetration Testing?

Penetration testing is a structured, authorized security assessment in which skilled security engineers simulate how a motivated attacker probes your systems. Rather than stopping at a list of theoretical software warnings, testers actively map your web applications, APIs, and networks, look for weaknesses, and test whether those weaknesses can be combined to reach sensitive data or administrative functions.

A thorough engagement covers three core layers:

- **Web application penetration testing:** Evaluating authentication, session handling, role-based access control, file uploads, and multi-step business workflows.
- **API penetration testing:** Testing REST and GraphQL endpoints for broken object-level authorization, rate-limit gaps, mass assignment, and unverified webhook callbacks.
- **Network penetration testing:** Inspecting external attack surfaces, exposed administrative services, lateral movement paths, and misconfigured internal segments.

## Why Automated Vulnerability Scanners Are Not Enough

Automated vulnerability scanners are useful for hygiene. They check servers and endpoints against known signatures, missing patches, and common configuration mistakes. However, automated tools test checks in isolation—they do not understand your business logic.

Consider a hypothetical scenario: an online retail platform passes every automated scan with zero critical alerts. On paper, everything looks clean. Yet during a manual engagement, a tester notices an overlooked staging login portal alongside a predictable password reset link. Individually, neither issue looks catastrophic to a scanner. Chained together by a patient human, they could lead to administrative access.

> **Key Takeaway:** Automated tools look for known patterns one check at a time. Human testers connect small, seemingly minor gaps across applications, APIs, and networks to reveal real-world attack paths.

## Vulnerability Scanning vs. Penetration Testing

Many teams use the terms interchangeably, but **vulnerability scanning** and **penetration testing** serve different purposes in a healthy security program:

1. **Scope and Depth:** Vulnerability scanning runs automated checks across servers, websites, and cloud assets to surface known exposures quickly. Penetration testing goes deeper with manual probing, logic chaining, and exploitation verification.
2. **Noise vs. Validation:** Raw scanner exports can generate hundreds of pages of unverified alerts. Penetration testing—and manually validated vulnerability scanning—filters out false alarms so engineers focus on what is genuinely exploitable.
3. **Cadence:** Vulnerability scanning works best on a recurring weekly, monthly, or quarterly rhythm as infrastructure changes. Penetration testing is ideal before major launches, after significant architectural changes, and on a regular annual or semi-annual schedule.

## Common Security Weaknesses in Websites, APIs, and Networks

Across modern environments, attackers repeatedly target the same foundational gaps:

- **Broken Access Control:** Users able to view or modify another customer's records simply by changing an identifier in an API request.
- **Authentication and Session Flaws:** Predictable reset tokens, missing multi-factor enforcement on admin panels, or lingering staging accounts.
- **Misconfigured Cloud and Network Services:** Storage buckets, internal dashboards, or management ports inadvertently exposed to the public internet.
- **Third-Party Integration Gaps:** Payment or messaging webhooks that fail to verify signatures or trust unvalidated external input.

## How Bytes Encrypt Approaches Penetration Testing

At **Bytes Encrypt**, our philosophy is straightforward: your scanner says green—we say prove it. We map your applications, APIs, and networks, then test them the way a motivated stranger would, demonstrating each step clearly.

Every engagement is designed to be immediately useful to both leadership and engineering teams:

- **Replayable Proof:** Every finding includes step-by-step reproduction proof rather than a vague severity label.
- **Business-Impact Notes:** Plain-language explanations of what an attacker could actually reach, take, or change.
- **Developer-Ready Fix Guidance:** Practical remediation notes written for the engineer who will implement the patch.
- **One Free Retest:** Once your team deploys fixes, we perform security retesting at no additional cost to verify that each weakness is closed.

Between full penetration tests, our **Vulnerability Scanning** service runs on a weekly, monthly, or quarterly rhythm matched to how fast you ship—with manual validation so your team receives a short, ordered fix list instead of a 400-page export.

## How to Prioritize and Fix Vulnerabilities

Finding weaknesses is only half the job. To turn assessment results into measurable risk reduction:

1. **Prioritize by Reachability and Impact:** Address internet-facing authentication, privilege escalation, and sensitive data exposure paths before low-impact informational items.
2. **Fix Root Causes, Not Symptoms:** If an API endpoint lacks server-side authorization checks, audit sibling endpoints and middleware rather than patching a single route.
3. **Verify Every Patch:** Always schedule **security retesting** after remediation to confirm the fix works and did not introduce a regression.

## When Should an Organization Perform Penetration Testing?

Do not wait for an annual compliance deadline if your environment changes every week. Organizations typically benefit most from penetration testing:

- Before launching a new web application, mobile app, or customer-facing API.
- After major authentication, payment, or infrastructure changes.
- Before enterprise customer security reviews or audit milestones.
- On a consistent recurring schedule paired with ongoing vulnerability scanning.

## Frequently Asked Questions

### How often should a business run penetration testing?

Most growing businesses schedule manual penetration testing at least annually and before major product launches or architectural changes, while running vulnerability scanning monthly or quarterly in between.

### What is the difference between vulnerability scanning and penetration testing?

Vulnerability scanning uses automated tools to detect known weaknesses across servers and applications, whereas penetration testing uses human expertise to manually chain flaws, test business logic, and prove real-world impact.

### Is a retest included after our developers fix the findings?

Yes. Every Bytes Encrypt penetration test includes one free retest once your engineering team has patched the reported issues so you can confirm remediation.

## Conclusion

Automated scans alone cannot keep pace with modern attackers. Combining recurring, manually validated vulnerability scanning with regular web, API, and network penetration testing gives your business clear visibility into real risks—and gives your developers actionable fixes with verified retesting.

Ready to test your defenses before someone else does? Explore Bytes Encrypt's Penetration Testing and Vulnerability Scanning services or reach out to our security desk below to scope an engagement.`,
  },
  {
    title:
      "AI Security in 2026: Protecting Your Business from Prompt Injection and Data Leakage",
    slug: "ai-security-prompt-injection-data-leakage-2026",
    shortDescription:
      "AI assistants and RAG pipelines open powerful workflows—but also create new risks. Learn how prompt injection, vector store exposure, and tool misuse happen and how AI penetration testing prevents them.",
    seoTitle:
      "AI Security in 2026: Prompt Injection & Data Leakage Protection | Bytes Encrypt",
    metaDescription:
      "Learn how prompt injection, RAG data leakage, and excessive agent permissions threaten LLM applications, and how AI penetration testing secures your AI stack.",
    primaryKeyword: "AI security",
    secondaryKeywords:
      "AI penetration testing, LLM application security, RAG security assessment, prompt injection testing, AI security consulting, secure AI application development",
    tags: "AI Security, LLM Security, Prompt Injection, RAG Security, OWASP LLM",
    contentType: "image",
    imageUrl: "/training-ai-lab.jpg",
    imageAlt:
      "AI security engineers reviewing large language model guardrails and RAG pipeline permissions",
    status: "published",
    description: `Businesses are rapidly adopting AI chatbots, internal knowledge assistants, and automated workflow agents. When an assistant can summarize customer tickets, query company documents, or trigger backend actions, productivity jumps immediately.

However, an AI assistant connected to real business data and internal tools is also a new kind of door into your organization. Unlike traditional web forms that expect structured inputs, Large Language Models (LLMs) process natural language—where instructions and untrusted user data sit side by side. Without proper **AI security** controls, helpful assistants can be steered into leaking sensitive information or misusing connected tools.

## Why Businesses Are Adopting AI Chatbots and LLM Applications

From customer support bots to internal Retrieval-Augmented Generation (RAG) assistants, LLM applications allow users to search knowledge bases and automate multi-step tasks in plain language. Because these systems sit close to confidential documents, customer records, and operational APIs, security must be engineered across the entire AI stack—not just at the user interface.

## What Is Prompt Injection?

**Prompt injection** occurs when crafted user input—or hidden text inside a retrieved document—overrides the AI assistant's original system instructions. Because the model evaluates system rules and user text in the same context window, an attacker can attempt to hijack the conversation.

There are two main forms:

- **Direct Prompt Injection:** A user explicitly instructs the assistant to ignore prior rules, reveal its system prompt, or output restricted data.
- **Indirect Prompt Injection:** Malicious instructions are embedded inside an external webpage, uploaded file, or database record that the assistant reads during retrieval, quietly redirecting its behavior.

> **Important Security Principle:** Never rely solely on polite wording inside a system prompt to enforce access control. Prompt instructions are guidance for the model, not a security boundary.

## Risks in RAG Systems, Vector Databases, and Agent Tools

When securing **LLM application security**, the model itself is only one layer. Serious exposures frequently live in the surrounding architecture:

1. **Missing Per-User Permission Checks in RAG:** If all company or customer documents are indexed into one shared vector database without per-user retrieval filters, one user's query may pull another customer's confidential records into the model's context.
2. **Data Leakage Through Summarization:** Even when raw files are hidden, an unprotected assistant may summarize or paraphrase restricted records if retrieval filtering is weak.
3. **Excessive AI Agent Permissions:** When an AI assistant can call tools—such as querying databases, sending emails, or modifying records—overly broad service permissions allow an attacker to abuse those tools through prompt manipulation.

## Mapping Risks to the OWASP Top 10 for LLM Applications

The **OWASP Top 10 for LLM Applications** provides a practical baseline for evaluating AI systems. Key areas include prompt injection, sensitive information disclosure, insecure output handling, excessive agency, and supply-chain risks. Mapping findings to this framework helps engineering and security teams track AI risks with the same rigor as traditional web vulnerabilities.

## How Businesses Can Secure AI-Powered Applications

Effective protection combines **secure AI application development** with independent adversarial testing:

- **Enforce Per-User Authorization at Retrieval:** Verify user identity and role permissions before retrieving chunks from vector stores or databases.
- **Apply Least Privilege to Agent Tools:** Restrict which tools an agent can invoke, validate parameters on the server, and require confirmation for sensitive actions.
- **Implement Guardrails and Output Filtering:** Inspect inputs and filter model outputs before returning responses or passing them to downstream systems.
- **Monitor Usage and Anomalies:** Log interactions and watch for repeated jailbreak attempts or unusual data-access patterns.

## The Importance of AI Penetration Testing

Standard web scanners cannot hold an adversarial conversation with a chatbot or test whether a RAG filter leaks cross-tenant context. **AI penetration testing** puts human testers in front of your assistant before customers ever interact with it.

At **Bytes Encrypt**, our AI Penetration Testing and **RAG security assessment** services focus on how real attackers probe AI deployments:

- **Prompt Injection Testing:** Attempting direct and indirect prompt injection, jailbreaks, and instruction hijacking.
- **Cross-User Data Isolation Checks:** Verifying that one user can never retrieve or infer another customer's data.
- **Hidden Layer Review:** Inspecting document stores, retrieval filters, vector databases, and the permissions your agent runs with.
- **OWASP LLM Mapping:** Delivering clear findings mapped to the OWASP Top 10 for LLM Applications with practical fix guidance.

For organizations building new AI capabilities, our **Secure AI Application Development** and **AI Security Consulting** teams design custom assistants, permission-aware RAG pipelines, guardrails, and monitoring from day one—followed by pre-launch adversarial testing by our AI pen test team.

## Practical AI Security Recommendations

If your team is planning or already running an AI assistant, start with these four steps:

1. Map every data source and tool your LLM can reach and classify who is authorized to access each one.
2. Enforce permission filtering in backend code and retrieval queries rather than inside prompt text.
3. Run **prompt injection testing** and adversarial reviews before moving prototypes to production.
4. Train engineering and security teams through hands-on workshops using both vulnerable and hardened AI assistants.

## Frequently Asked Questions

### What is the biggest risk in RAG-based AI assistants?

One of the most common risks is indexing documents from multiple users or departments into a shared vector store without enforcing per-user permission filters before context is sent to the language model.

### Can system prompts prevent data leakage on their own?

No. System prompts can guide tone and formatting, but determined prompt injection can bypass text-only rules. Access control must be enforced at the database, API, and retrieval layers.

### When should we run AI penetration testing?

Run AI penetration testing before launching a new chatbot, RAG system, or tool-using agent to production, and whenever you connect new data sources or agent capabilities.

## Conclusion

AI assistants deliver real value only when they help users without oversharing. By combining permission-aware architecture, practical guardrails, and dedicated AI penetration testing mapped to the OWASP Top 10 for LLM Applications, businesses can adopt LLMs safely.

Building or deploying an AI assistant? Connect with Bytes Encrypt for AI Penetration Testing, AI Security Consulting, or Secure AI Application Development.`,
  },
  {
    title:
      "Cybersecurity Awareness Training: How to Turn Employees into Your First Line of Defense",
    slug: "cybersecurity-awareness-training-employees",
    shortDescription:
      "Annual slide decks are forgotten within days. Discover how phishing simulations, live attack demonstrations, and role-based interactive training turn employees into an active security layer.",
    seoTitle:
      "Cybersecurity Awareness Training for Employees | Bytes Encrypt",
    metaDescription:
      "Turn employees into your first line of defense with phishing simulations, live attack demonstrations, and role-based interactive cybersecurity awareness training.",
    primaryKeyword: "cybersecurity awareness training",
    secondaryKeywords:
      "phishing simulation, interactive awareness training, live attack demonstrations, corporate security programs, security awareness workshops",
    tags: "Security Awareness, Phishing Simulation, Corporate Training, Human Risk",
    contentType: "image",
    imageUrl: "/spotlight-labs.jpg",
    imageAlt:
      "Employees participating in an interactive cybersecurity awareness and phishing defense workshop",
    status: "published",
    description: `Organizations invest heavily in firewalls, cloud controls, and endpoint monitoring—yet attackers regularly bypass technical perimeters by targeting the people using those systems every day. A convincing invoice email, an urgent password reset request, or a spoofed executive message can put credentials at risk in seconds.

Turning employees into your first line of defense does not mean blaming staff or forcing everyone through tedious annual slide decks. When **cybersecurity awareness training** is practical, realistic, and tailored to each role, people recognize threats faster and report them with confidence.

## Why Employees Are a Critical Part of Cybersecurity

Every department handles sensitive workflows—finance approves payments, HR manages employee records, developers handle source code and access keys, and executives make high-stakes decisions. Because attackers tailor their messages to daily business routines, strengthening human judgment protects the entire organization.

## Common Social Engineering, Phishing, and BEC Risks

To defend effectively, staff need to recognize the tactics attackers actually use:

- **Phishing Attacks:** Fraudulent emails or messages mimicking trusted vendors, delivery notices, HR updates, or login prompts to steal credentials.
- **Business Email Compromise (BEC):** Impersonation of executives, managers, or suppliers requesting urgent wire transfers, gift cards, or confidential files.
- **Password and Credential Reuse:** Using the same password across personal and work accounts, making credential stuffing far more dangerous.
- **Social Engineering Beyond Email:** Phone pretexting, malicious links in chat tools, and unsafe sharing of sensitive data with unverified AI or external tools.

## Why Traditional Slide-Deck Training Fails

Most employees forget passive lecture slides within days. Long, generic compliance videos treat a software engineer, an accountant, and a receptionist identically—overwhelming non-technical staff while boring technical teams. Real behavior change requires hands-on engagement and memorable moments.

## Building an Effective Employee Training Program

At **Bytes Encrypt**, our security awareness and **corporate security programs** are built around three practical pillars that work together:

### 1. Live Attack Demonstrations

Slides rarely change habits, but watching how an attack unfolds in real time leaves a lasting impression. In our 60 to 90 minute **Live Attack Demonstrations**, our team stages a controlled attack scenario—showing how a single convincing email and one click can compromise a laptop on screen. Staff walk away with three simple habits they actually remember and a healthy habit of pausing before clicking.

### 2. Phishing Simulations That Coach Instead of Punishing

Effective **phishing simulation** programs are built around your company's real tools, tone, and common workflows—such as invoices, delivery updates, and HR notices. Crucially, anyone who clicks lands on an instant, friendly micro-lesson rather than a reprimand.

> **Best Practice:** Measure both click rate and **reporting rate**. A team that spots and reports suspicious emails quickly is actively defending your organization.

### 3. Role-Based Interactive Awareness Training

Our **Interactive Awareness Training** replaces one-size-fits-all lectures with short, challenge-based modules, spot-the-scam rounds, and scenario decisions. Content is tuned by role so:

- **Finance teams** practice spotting invoice fraud and payment redirection.
- **Developers** focus on secret leaks, repository hygiene, and safe coding habits.
- **Managers and executives** practice recognizing impersonation and BEC attempts.
- **General staff** build strong habits around phishing, passwords, safe data sharing, remote work, and safe AI tool use.

## How to Measure Employee Security Awareness

A strong program gives leadership clear visibility without drowning teams in busywork:

1. **Start with a Needs Assessment:** Identify your organization's key roles, tools, and primary human-risk areas before building the curriculum.
2. **Track Reporting Speed and Participation:** Monitor how quickly simulated and real suspicious emails are reported alongside click trends.
3. **Use Knowledge Assessments and Summary Reports:** Short knowledge checks verify comprehension and provide clear management summary reports for leadership and audit records.

## Step-by-Step: Launching Your Program

1. **Assess Roles and Risks:** Group staff into relevant tracks (executives, IT teams, developers, and general employees).
2. **Kick Off with Impact:** Run a live attack demonstration or interactive workshop to build immediate engagement.
3. **Reinforce Continuously:** Schedule tailored phishing simulations and short role-based modules throughout the year, delivered onsite or virtually.
4. **Review and Adapt:** Use trend reports and assessment results to focus extra coaching where it helps most.

## Frequently Asked Questions

### How often should organizations run phishing simulations?

Running realistic, low-friction phishing simulations regularly—paired with instant micro-lessons—keeps threat recognition sharp without causing fatigue.

### Can cybersecurity awareness training be tailored for technical and non-technical teams?

Yes. Role-based corporate security programs deliver separate, relevant tracks for executives, IT teams, developers, and general staff rather than forcing everyone through identical slides.

### Are onsite and virtual training options available?

Yes. Bytes Encrypt delivers interactive awareness workshops, live attack demonstrations, and corporate security programs both onsite and online.

## Conclusion

Technology alone cannot stop every social engineering attempt. By combining live attack demonstrations, coaching-first phishing simulations, and role-based interactive training, your employees become a reliable, proactive defense layer.

Ready to build a practical security culture? Explore Bytes Encrypt's Security Awareness and Corporate Security Programs or contact our team below to plan a tailored session.`,
  },
];

const now = new Date().toISOString();

for (const article of ARTICLES) {
  const existing = await client.execute({
    sql: "SELECT id FROM blogs WHERE slug = ? LIMIT 1",
    args: [article.slug],
  });

  if (existing.rows.length > 0) {
    await client.execute({
      sql: `
        UPDATE blogs SET
          title = ?, shortDescription = ?, description = ?, contentType = ?,
          imageUrl = ?, imageAlt = ?, status = ?, seoTitle = ?, metaDescription = ?,
          primaryKeyword = ?, secondaryKeywords = ?, tags = ?, updatedAt = ?
        WHERE slug = ?
      `,
      args: [
        article.title,
        article.shortDescription,
        article.description,
        article.contentType,
        article.imageUrl,
        article.imageAlt,
        article.status,
        article.seoTitle,
        article.metaDescription,
        article.primaryKeyword,
        article.secondaryKeywords,
        article.tags,
        now,
        article.slug,
      ],
    });
    console.log("Updated article:", article.slug);
  } else {
    await client.execute({
      sql: `
        INSERT INTO blogs (
          title, slug, shortDescription, description, contentType,
          imageUrl, imageAlt, cloudinaryPublicId, videoUrl, iframeUrl,
          status, seoTitle, metaDescription, primaryKeyword, secondaryKeywords, tags,
          createdAt, updatedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      args: [
        article.title,
        article.slug,
        article.shortDescription,
        article.description,
        article.contentType,
        article.imageUrl,
        article.imageAlt,
        article.status,
        article.seoTitle,
        article.metaDescription,
        article.primaryKeyword,
        article.secondaryKeywords,
        article.tags,
        now,
        now,
      ],
    });
    console.log("Inserted article:", article.slug);
  }
}

const verify = await client.execute({
  sql: "SELECT id, title, slug, status, imageUrl FROM blogs ORDER BY id ASC",
  args: [],
});
console.log("Total blogs in DB:", verify.rows.length);
for (const row of verify.rows) {
  console.log(`- [${row.status}] /blogs/${row.slug} (${row.imageUrl})`);
}
