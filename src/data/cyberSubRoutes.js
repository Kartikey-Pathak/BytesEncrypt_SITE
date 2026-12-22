export const CYBER_SUBROUTE_DETAILS = {
  "penetration-testing": {
    "slug": "penetration-testing",
    "title": "Penetration Testing",
    "category": "Offensive Security",
    "categoryId": "offensive-security",
    "metaTitle": "Penetration Testing | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Manual web, API, and network penetration testing with replayable proof, business-impact notes, developer-ready fixes, and one free retest.",
    "tagline": "Your scanner says green. We say prove it.",
    "heroImage": "/services/penetration-testing.jpg",
    "secondaryImage": "/marquee/pentest.svg",
    "overviewHeading": "Beyond automated green checkmarks.",
    "overviewParagraphs": [
      "A retail client once passed every automated scan, yet a forgotten staging login and a predictable password reset link gave us admin access in under two hours. That gap—between what automated tools report and what a patient human can chain together—is where real breaches happen.",
      "We map your web applications, APIs, and internal or external networks, then attack them the way a motivated stranger would. Every finding is demonstrated clearly on screen with replayable proof so your engineering team sees both the exploit path and the exact fix."
    ],
    "highlights": [
      "Every finding comes with a replayable proof, not a vague severity label",
      "Business-impact notes explaining what an attacker could actually take or change",
      "Fix guidance written for the developer who will do the work",
      "One free retest once your team has patched the findings"
    ],
    "focusHeading": "What we test across your stack",
    "focusDescription": "Structured manual testing across OWASP Top 10 categories, chained business logic, and hidden infrastructure paths.",
    "focusAreas": [
      {
        "title": "Authentication & Session Management",
        "description": "Password reset flows, MFA bypasses, JWT validation, token predictability, and forgotten staging or admin portals."
      },
      {
        "title": "Access Control & Privilege Escalation",
        "description": "Horizontal and vertical authorization checks, IDOR vulnerabilities, and role boundaries across user tenants."
      },
      {
        "title": "Injection & Input Handling",
        "description": "SQL injection, command injection, SSRF, XSS, template injection, and unsafe file upload or parsing paths."
      },
      {
        "title": "APIs, GraphQL & Integrations",
        "description": "REST and GraphQL schema abuse, mass assignment, rate-limit gaps, webhook verification, and third-party callbacks."
      },
      {
        "title": "Business Logic Chaining",
        "description": "Multi-step checkout, workflow, or approval bypasses that automated scanners have no context to understand."
      },
      {
        "title": "Network & Exposed Services",
        "description": "External attack surface enumeration, misconfigured internal services, weak ciphers, and lateral pivot paths."
      }
    ],
    "methodologyHeading": "How our penetration test works",
    "methodologyDescription": "A transparent, engineer-friendly engagement from initial scoping through verified remediation.",
    "processSteps": [
      {
        "step": "01",
        "title": "Attack Surface Mapping",
        "description": "We confirm scope, roles, and environments, then map every endpoint, API route, user role, and exposed asset."
      },
      {
        "step": "02",
        "title": "Manual Exploitation & Chaining",
        "description": "Our testers combine targeted tooling with patient manual probing to chain real-world paths toward sensitive data."
      },
      {
        "step": "03",
        "title": "Replayable Reporting & Walkthrough",
        "description": "You receive step-by-step reproduction proof, business-impact context, and developer-ready remediation notes."
      },
      {
        "step": "04",
        "title": "Free Verification Retest",
        "description": "Once your engineers ship fixes, we retest every reported finding at no extra cost and issue an updated status."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Executive risk summary framed around real business impact rather than generic CVSS noise",
      "Replayable proof-of-concept steps, screenshots, and HTTP requests for every finding",
      "Practical fix guidance tailored to your application stack and developer workflow",
      "Complimentary retest and confirmation report after patching"
    ],
    "faqs": [
      {
        "id": "pt-1",
        "question": "Why isn't an automated vulnerability scanner enough?",
        "answer": "Automated tools check known signatures in isolation. They miss chained logic flaws—like an overlooked staging login paired with a predictable password reset link—which human attackers exploit in hours."
      },
      {
        "id": "pt-2",
        "question": "What does replayable proof mean in your reports?",
        "answer": "Every finding includes exact reproduction steps, request/response captures, or recorded walkthroughs so your developers can verify the issue immediately instead of guessing from a severity label."
      },
      {
        "id": "pt-3",
        "question": "Is a retest included after we fix the vulnerabilities?",
        "answer": "Yes. Every penetration test includes one free retest once your engineering team has deployed the patches, confirming each weakness is closed."
      },
      {
        "id": "pt-4",
        "question": "Can you test web apps, APIs, and networks together?",
        "answer": "Yes. We routinely map and test web applications, REST/GraphQL APIs, and underlying network infrastructure together so cross-layer attack paths are caught."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Automated tools stop at isolated signatures, and checklist vendors hand over generic PDF dumps. We work the way a patient human attacker works—chaining real weaknesses and giving your engineers proof they can act on immediately.",
      "image": "/cyber-security-audit.jpg",
      "imageAlt": "Security engineers validating chained exploit paths manually",
      "comparisons": [
        {
          "label": "Manual Attack Chaining vs. Surface Scans",
          "other": "Scanners check single endpoints against known signatures and still miss forgotten staging logins or reset-link flaws.",
          "bytesEncrypt": "Testers chain multi-step authentication, role, and business-logic gaps together just like a motivated attacker."
        },
        {
          "label": "Replayable Proof vs. Raw Severity Exports",
          "other": "Many vendors hand over inflated severity tables with minimal reproduction context.",
          "bytesEncrypt": "Every finding includes exact replayable proof on screen, business-impact notes, and developer-ready fix steps."
        },
        {
          "label": "Free Verification Retest Included",
          "other": "Re-verifying patched fixes often triggers a fresh scoping fee or delays sign-off.",
          "bytesEncrypt": "One free retest is built into every penetration test so you know every fix holds."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Most engagements run for 2–4 weeks, depending on the size and complexity of your application, API surface, and network scope.",
      "pricing": "We offer tailored packages, because a simple startup app doesn't have the same needs as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "penetration testing",
      "offensive security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Penetration Testing — Offensive Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Offensive Security",
        "heading": "Beyond automated green checkmarks.",
        "description": "We map your web applications, APIs, and internal or external networks, then attack them the way a motivated stranger would. Every finding is demonstrated clearly on screen with replayable proof so your engineering team sees both the exploit path and the exact fix.",
        "highlightNote": "Your scanner says green. We say prove it.",
        "features": [
          "Authentication & Session Management",
          "Access Control & Privilege Escalation",
          "Injection & Input Handling",
          "APIs, GraphQL & Integrations",
          "Business Logic Chaining",
          "Network & Exposed Services"
        ],
        "featureColumns": 2,
        "image": "/services/penetration-testing.jpg",
        "imageAlt": "Penetration Testing operational environment",
        "ctaLabel": "Request Penetration Testing",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Structured manual testing across OWASP Top 10 categories, chained business logic, and hidden infrastructure paths.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Executive risk summary framed around real business impact rather than generic CVSS noise",
          "Replayable proof-of-concept steps, screenshots, and HTTP requests for every finding",
          "Practical fix guidance tailored to your application stack and developer workflow",
          "Complimentary retest and confirmation report after patching"
        ],
        "featureColumns": 1,
        "image": "/cyber-security-audit.jpg",
        "imageAlt": "Penetration Testing review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Penetration Testing",
      "intro": "Structured manual testing across OWASP Top 10 categories, chained business logic, and hidden infrastructure paths.",
      "items": [
        {
          "title": "Authentication & Session Management",
          "description": "Password reset flows, MFA bypasses, JWT validation, token predictability, and forgotten staging or admin portals."
        },
        {
          "title": "Access Control & Privilege Escalation",
          "description": "Horizontal and vertical authorization checks, IDOR vulnerabilities, and role boundaries across user tenants."
        },
        {
          "title": "Injection & Input Handling",
          "description": "SQL injection, command injection, SSRF, XSS, template injection, and unsafe file upload or parsing paths."
        },
        {
          "title": "APIs, GraphQL & Integrations",
          "description": "REST and GraphQL schema abuse, mass assignment, rate-limit gaps, webhook verification, and third-party callbacks."
        }
      ]
    }
  },
  "red-teaming": {
    "slug": "red-teaming",
    "title": "Red Teaming",
    "category": "Offensive Security",
    "categoryId": "offensive-security",
    "metaTitle": "Red Teaming | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Adversarial simulations targeting your crown jewels with phishing, credential theft, quiet lateral movement, and an hour-by-hour detection workshop.",
    "tagline": "One goal. No rules for the attacker. Your team gets a real fire drill.",
    "heroImage": "/services/red-teaming.jpg",
    "secondaryImage": "/marquee/redteam.svg",
    "overviewHeading": "Could someone reach your crown jewels unnoticed?",
    "overviewParagraphs": [
      "Penetration tests ask 'what is vulnerable?'. A red team asks 'could someone reach your crown jewels without you noticing?'. We agree on a concrete objective—such as payroll records, source code repositories, or a production database—and clear rules of engagement.",
      "Using realistic phishing, stolen credentials, and quiet lateral movement, we test your people, technology, and monitoring together. Your security team defends as usual, and afterward we sit down together to replay the attack hour by hour."
    ],
    "highlights": [
      "A single agreed objective and clear rules of engagement",
      "A minute-by-minute attack story your leadership can follow",
      "Honest scoring of what your team spotted, missed, and how fast they reacted",
      "A joint workshop that turns the exercise into better detection"
    ],
    "focusHeading": "How we simulate a real adversary",
    "focusDescription": "Full-scope adversarial operations testing prevention, detection, and incident response under realistic conditions.",
    "focusAreas": [
      {
        "title": "Crown-Jewel Objective Scoping",
        "description": "Targeting high-value business assets such as payroll data, proprietary code, cloud root access, or production databases."
      },
      {
        "title": "Realistic Initial Access",
        "description": "Controlled phishing, exposed service probing, and credential discovery tailored to your organization's real footprint."
      },
      {
        "title": "Quiet Lateral Movement",
        "description": "Stealthy pivoting across identity providers, endpoints, and internal networks without triggering noisy alerts."
      },
      {
        "title": "Privilege & Identity Escalation",
        "description": "Tracing delegated permissions, service accounts, and trust relationships that turn one foothold into domain control."
      },
      {
        "title": "Detection & Response Stress Test",
        "description": "Measuring mean time to detect and respond across your SIEM, EDR, and on-call security workflows."
      },
      {
        "title": "Joint Purple-Team Replay",
        "description": "A collaborative hour-by-hour debrief converting every blind spot into tuned alerts and stronger playbooks."
      }
    ],
    "methodologyHeading": "From objective to stronger detection",
    "methodologyDescription": "A structured fire drill designed to make your defensive team measurably sharper, not just hand over a report.",
    "processSteps": [
      {
        "step": "01",
        "title": "Objective & Rules of Engagement",
        "description": "Define the crown-jewel target, safe boundaries, escalation contacts, and measurement criteria with leadership."
      },
      {
        "step": "02",
        "title": "Covert Adversarial Campaign",
        "description": "Execute reconnaissance, initial access, and quiet lateral movement while your defenders operate normally."
      },
      {
        "step": "03",
        "title": "Hour-by-Hour Attack Replay",
        "description": "Present a minute-by-minute attack narrative showing exactly what your alerts caught, missed, and delayed."
      },
      {
        "step": "04",
        "title": "Joint Detection Workshop",
        "description": "Work side by side with your defenders to tune telemetry, detection rules, and response handoffs."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Clear executive attack story showing how the crown-jewel target was reached or blocked",
      "Honest detection scorecard measuring alert coverage and response speed",
      "Timestamped telemetry timeline aligned with your SIEM and endpoint logs",
      "Actionable detection engineering and response improvements from the joint workshop"
    ],
    "faqs": [
      {
        "id": "rt-1",
        "question": "How does Red Teaming differ from Penetration Testing?",
        "answer": "Penetration testing focuses on finding all vulnerabilities within a defined scope. Red Teaming tests whether an attacker can quietly achieve a specific business objective—like reaching payroll or source code—and how effectively your team detects and responds."
      },
      {
        "id": "rt-2",
        "question": "Will the engagement disrupt production systems?",
        "answer": "No. Before starting, we establish strict rules of engagement and safe boundaries with designated leadership contacts so operations remain protected throughout the simulation."
      },
      {
        "id": "rt-3",
        "question": "What happens after the red team exercise ends?",
        "answer": "We walk through the entire operation hour by hour with your leadership and defenders, scoring what was spotted or missed and running a joint workshop to improve detection."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Scanners cannot phish staff, move quietly across identity boundaries, or test how fast your defenders respond. And unlike vendors who vanish after dropping a report, we stay for an hour-by-hour replay and joint detection workshop.",
      "image": "/training-forensics-lab.jpg",
      "imageAlt": "Security analysts conducting an adversarial replay and detection workshop",
      "comparisons": [
        {
          "label": "Goal-Driven Adversary Simulation vs. Noisy Scans",
          "other": "Automated tools and scripted checks trigger loud alerts on surface ports without testing real detection resilience.",
          "bytesEncrypt": "We target an agreed crown jewel—payroll, source code, or production data—using quiet phishing and lateral movement."
        },
        {
          "label": "Hour-by-Hour Attack Story vs. Generic Findings",
          "other": "Typical reports list isolated technical weaknesses without showing how defenders reacted.",
          "bytesEncrypt": "Leadership gets a minute-by-minute narrative and honest scoring of what your team spotted, missed, and how fast they acted."
        },
        {
          "label": "Joint Detection Workshop Included",
          "other": "Traditional engagements stop once the PDF is emailed.",
          "bytesEncrypt": "We sit down together with your defenders afterward to turn every blind spot into tuned alerts."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Most engagements run for 2–4 weeks from rules-of-engagement alignment through covert simulation, hour-by-hour replay, and your joint detection workshop.",
      "pricing": "We offer tailored packages, because a lean growth-stage team doesn't have the same footprint or detection stack as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "red teaming",
      "offensive security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Red Teaming — Offensive Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Offensive Security",
        "heading": "Could someone reach your crown jewels unnoticed?",
        "description": "Using realistic phishing, stolen credentials, and quiet lateral movement, we test your people, technology, and monitoring together. Your security team defends as usual, and afterward we sit down together to replay the attack hour by hour.",
        "highlightNote": "One goal. No rules for the attacker. Your team gets a real fire drill.",
        "features": [
          "Crown-Jewel Objective Scoping",
          "Realistic Initial Access",
          "Quiet Lateral Movement",
          "Privilege & Identity Escalation",
          "Detection & Response Stress Test",
          "Joint Purple-Team Replay"
        ],
        "featureColumns": 2,
        "image": "/services/red-teaming.jpg",
        "imageAlt": "Red Teaming operational environment",
        "ctaLabel": "Request Red Teaming",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Full-scope adversarial operations testing prevention, detection, and incident response under realistic conditions.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Clear executive attack story showing how the crown-jewel target was reached or blocked",
          "Honest detection scorecard measuring alert coverage and response speed",
          "Timestamped telemetry timeline aligned with your SIEM and endpoint logs",
          "Actionable detection engineering and response improvements from the joint workshop"
        ],
        "featureColumns": 1,
        "image": "/training-forensics-lab.jpg",
        "imageAlt": "Red Teaming review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Red Teaming",
      "intro": "Full-scope adversarial operations testing prevention, detection, and incident response under realistic conditions.",
      "items": [
        {
          "title": "Crown-Jewel Objective Scoping",
          "description": "Targeting high-value business assets such as payroll data, proprietary code, cloud root access, or production databases."
        },
        {
          "title": "Realistic Initial Access",
          "description": "Controlled phishing, exposed service probing, and credential discovery tailored to your organization's real footprint."
        },
        {
          "title": "Quiet Lateral Movement",
          "description": "Stealthy pivoting across identity providers, endpoints, and internal networks without triggering noisy alerts."
        },
        {
          "title": "Privilege & Identity Escalation",
          "description": "Tracing delegated permissions, service accounts, and trust relationships that turn one foothold into domain control."
        }
      ]
    }
  },
  "vulnerability-scanning": {
    "slug": "vulnerability-scanning",
    "title": "Vulnerability Scanning",
    "category": "Offensive Security",
    "categoryId": "offensive-security",
    "metaTitle": "Vulnerability Scanning | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Scheduled server, website, and cloud vulnerability scans manually validated to eliminate false alarms and rank urgent patches.",
    "tagline": "Weaknesses don't wait for your annual audit.",
    "heroImage": "/services/vulnerability-scanning.jpg",
    "secondaryImage": "/marquee/vuln-radar.svg",
    "overviewHeading": "A short, ordered fix list—not a 400-page export.",
    "overviewParagraphs": [
      "A server that was safe in January can be exposed by March after a routine deployment or newly disclosed CVE. Waiting once a year for an assessment leaves months of unmonitored drift across websites, servers, and cloud assets.",
      "We run scheduled scans on a weekly, monthly, or quarterly rhythm matching how fast you ship, then do what automated scanners cannot: manually validate findings to strip out false alarms and rank what is genuinely urgent."
    ],
    "highlights": [
      "Weekly, monthly, or quarterly rhythm based on how fast you change",
      "Manual validation so your team never chases false alarms",
      "A simple trend view showing whether you are getting safer or just busier",
      "Patch priorities explained in plain language"
    ],
    "focusHeading": "Continuous visibility across changing assets",
    "focusDescription": "Scheduled coverage paired with human triage so engineers spend time patching real exposures instead of sorting scanner noise.",
    "focusAreas": [
      {
        "title": "External Web & Port Exposure",
        "description": "Tracking newly exposed ports, expired TLS certificates, outdated web frameworks, and misconfigured headers."
      },
      {
        "title": "Server & OS Patch Posture",
        "description": "Monitoring critical CVEs across Linux, Windows, containers, and internet-facing virtual machines."
      },
      {
        "title": "Cloud Asset Drift Detection",
        "description": "Spotting newly opened security groups, shadow endpoints, and configuration changes between releases."
      },
      {
        "title": "Manual False-Positive Removal",
        "description": "Security engineers validate flagged items before reporting so developers never waste sprints on dead ends."
      },
      {
        "title": "Urgency-First Fix Ranking",
        "description": "Ordering remediation by real exploitability and exposure instead of dumping raw alphabetical lists."
      },
      {
        "title": "Plain-Language Trend Tracking",
        "description": "Tracking closure velocity and recurring issue categories across cycles so risk drops measurably over time."
      }
    ],
    "methodologyHeading": "How scheduled scanning stays useful",
    "methodologyDescription": "A repeatable cycle tuned to your deployment speed and engineering capacity.",
    "processSteps": [
      {
        "step": "01",
        "title": "Asset Inventory & Cadence",
        "description": "Catalog servers, domains, and cloud targets and set a weekly, monthly, or quarterly schedule."
      },
      {
        "step": "02",
        "title": "Automated Sweep Execution",
        "description": "Run safe, low-impact scanning across your external and cloud perimeter to detect newly introduced exposures."
      },
      {
        "step": "03",
        "title": "Human Triage & Prioritization",
        "description": "Validate findings manually, strip out false alarms, and rank the few items that genuinely require action."
      },
      {
        "step": "04",
        "title": "Trend Review & Verification",
        "description": "Confirm patched items close cleanly in the next cycle and track posture trends for leadership."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Short, ordered fix list instead of raw 400-page scanner exports",
      "Manually verified findings with zero false-positive chase work",
      "Plain-language patch priority explanations for engineering and IT teams",
      "Cycle-over-cycle security trend view for management visibility"
    ],
    "faqs": [
      {
        "id": "vs-1",
        "question": "How often should we run vulnerability scans?",
        "answer": "We match the cadence to how fast your environment changes—typically weekly for fast-shipping SaaS teams, or monthly and quarterly for steadier infrastructure."
      },
      {
        "id": "vs-2",
        "question": "How do you prevent our team from drowning in false positives?",
        "answer": "Unlike self-service tools that hand over a 400-page export, our engineers manually validate findings and rank only what is truly urgent before sending your fix list."
      },
      {
        "id": "vs-3",
        "question": "Does vulnerability scanning replace penetration testing?",
        "answer": "No—scanning catches newly exposed software, ports, and known CVEs between releases, while manual penetration testing uncovers deeper chained logic and authentication flaws."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Self-service scanners dump hundreds of unverified alerts onto your engineering backlog. We pair scheduled scanning with manual validation so your team only fixes what actually matters.",
      "image": "/devsecops-pipeline.jpg",
      "imageAlt": "Security engineer reviewing prioritized infrastructure scan trends",
      "comparisons": [
        {
          "label": "Curated Fix List vs. 400-Page PDF Exports",
          "other": "Raw scanners flood teams with duplicate CVEs and low-impact noise that slows sprints.",
          "bytesEncrypt": "You get a short, ordered fix list ranked by real urgency and plain-language patch priorities."
        },
        {
          "label": "Manual False-Positive Validation",
          "other": "Automated dashboards force developers to waste hours investigating dead-end alerts.",
          "bytesEncrypt": "Our engineers manually verify flagged exposures before they ever reach your queue."
        },
        {
          "label": "Clear Trend Visibility Over Time",
          "other": "Point-in-time exports leave leadership guessing whether posture is improving.",
          "bytesEncrypt": "Every cycle shows a clean trend view: are you getting safer, or just busier?"
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Onboarding takes under a week, followed by a weekly, monthly, or quarterly scanning and validation rhythm—with deep-dive baseline reviews typically completed within 2–4 weeks.",
      "pricing": "We offer tailored packages, because a lean startup perimeter doesn't have the same asset count or cadence needs as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Transparent cycle or project-based pricing with clear quotes. No hidden fees."
    },
    "keywords": [
      "vulnerability scanning",
      "offensive security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Vulnerability Scanning — Offensive Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Offensive Security",
        "heading": "A short, ordered fix list—not a 400-page export.",
        "description": "We run scheduled scans on a weekly, monthly, or quarterly rhythm matching how fast you ship, then do what automated scanners cannot: manually validate findings to strip out false alarms and rank what is genuinely urgent.",
        "highlightNote": "Weaknesses don't wait for your annual audit.",
        "features": [
          "External Web & Port Exposure",
          "Server & OS Patch Posture",
          "Cloud Asset Drift Detection",
          "Manual False-Positive Removal",
          "Urgency-First Fix Ranking",
          "Plain-Language Trend Tracking"
        ],
        "featureColumns": 2,
        "image": "/services/vulnerability-scanning.jpg",
        "imageAlt": "Vulnerability Scanning operational environment",
        "ctaLabel": "Request Vulnerability Scanning",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Scheduled coverage paired with human triage so engineers spend time patching real exposures instead of sorting scanner noise.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Short, ordered fix list instead of raw 400-page scanner exports",
          "Manually verified findings with zero false-positive chase work",
          "Plain-language patch priority explanations for engineering and IT teams",
          "Cycle-over-cycle security trend view for management visibility"
        ],
        "featureColumns": 1,
        "image": "/devsecops-pipeline.jpg",
        "imageAlt": "Vulnerability Scanning review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Vulnerability Scanning",
      "intro": "Scheduled coverage paired with human triage so engineers spend time patching real exposures instead of sorting scanner noise.",
      "items": [
        {
          "title": "External Web & Port Exposure",
          "description": "Tracking newly exposed ports, expired TLS certificates, outdated web frameworks, and misconfigured headers."
        },
        {
          "title": "Server & OS Patch Posture",
          "description": "Monitoring critical CVEs across Linux, Windows, containers, and internet-facing virtual machines."
        },
        {
          "title": "Cloud Asset Drift Detection",
          "description": "Spotting newly opened security groups, shadow endpoints, and configuration changes between releases."
        },
        {
          "title": "Manual False-Positive Removal",
          "description": "Security engineers validate flagged items before reporting so developers never waste sprints on dead ends."
        }
      ]
    }
  },
  "ai-penetration-testing": {
    "slug": "ai-penetration-testing",
    "title": "AI Penetration Testing",
    "category": "Offensive Security",
    "categoryId": "offensive-security",
    "metaTitle": "AI Penetration Testing | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Adversarial testing for AI assistants, RAG pipelines, vector stores, and agent permissions against prompt injection and data leakage.",
    "tagline": "Your chatbot has access to real data. Let us talk to it first.",
    "heroImage": "/services/ai-penetration-testing.jpg",
    "secondaryImage": "/marquee/ai-pentest.svg",
    "overviewHeading": "Test your AI assistant before customers do.",
    "overviewParagraphs": [
      "An AI assistant that can read internal documents, query databases, or call APIs is a new kind of door into your business. Standard web scanners do not know how to talk a model into ignoring its system prompt or crossing tenant boundaries.",
      "We actively challenge your LLM applications through prompt injection, jailbreaks, and tool-abuse scenarios—while also inspecting the hidden layers behind the model: your RAG pipelines, vector stores, retrieval filters, and agent permissions."
    ],
    "highlights": [
      "Prompt injection, jailbreaks, and instruction-hijacking attempts",
      "Checks verifying one user can never see another user's data",
      "Review of RAG pipelines, vector stores, and agent permissions",
      "Findings mapped to the OWASP Top 10 for LLM Applications"
    ],
    "focusHeading": "Layers we probe in AI and LLM systems",
    "focusDescription": "Testing both the conversational interface and the retrieval, permission, and tool-execution infrastructure beneath it.",
    "focusAreas": [
      {
        "title": "Direct & Indirect Prompt Injection",
        "description": "Testing whether untrusted user inputs or poisoned retrieved documents can override system instructions."
      },
      {
        "title": "Cross-Tenant Data Leakage",
        "description": "Verifying retrieval filters and session isolation so one customer can never extract another customer's records."
      },
      {
        "title": "Agent Tool & Function Abuse",
        "description": "Attempting to coerce autonomous agents into calling privileged tools, internal APIs, or destructive actions."
      },
      {
        "title": "RAG & Vector Store Security",
        "description": "Inspecting embedding access controls, document ingestion boundaries, and metadata filtering logic."
      },
      {
        "title": "System Prompt & Secret Extraction",
        "description": "Probing for leaked system instructions, API keys, internal schema details, or sensitive grounding context."
      },
      {
        "title": "OWASP LLM Top 10 Alignment",
        "description": "Structured assessment covering sensitive disclosure, excessive agency, insecure output handling, and guardrails."
      }
    ],
    "methodologyHeading": "How we test AI systems",
    "methodologyDescription": "Combining adversarial red-teaming techniques with architectural inspection of retrieval and tool permissions.",
    "processSteps": [
      {
        "step": "01",
        "title": "AI Architecture & Threat Mapping",
        "description": "Map models, system prompts, RAG data sources, vector store filters, and connected tool permissions."
      },
      {
        "step": "02",
        "title": "Adversarial Conversation Testing",
        "description": "Run structured prompt injection, jailbreak, indirect document poisoning, and tool-abuse attempts."
      },
      {
        "step": "03",
        "title": "Isolation & Permission Verification",
        "description": "Test multi-user boundaries and backend authorization to confirm enforcement happens outside the prompt."
      },
      {
        "step": "04",
        "title": "Guardrail Hardening & Retest",
        "description": "Provide OWASP LLM-mapped findings, practical permission fixes, and retest your hardened assistant."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Replayable adversarial prompt transcripts and exact reproduction steps",
      "Assessment of RAG retrieval isolation and agent tool-calling permissions",
      "Findings mapped directly to the OWASP Top 10 for LLM Applications",
      "Engineering guidance for server-side enforcement and output guardrails"
    ],
    "faqs": [
      {
        "id": "ai-1",
        "question": "Why do AI chatbots need specialized penetration testing?",
        "answer": "AI assistants connected to documents, databases, or tools introduce risks like prompt injection, cross-user RAG leakage, and excessive agent agency that traditional web scanners cannot detect."
      },
      {
        "id": "ai-2",
        "question": "Do you only test the chat prompt, or the backend too?",
        "answer": "We test both. Alongside adversarial prompt attacks, we inspect your RAG pipelines, vector store retrieval filters, and the underlying permissions your agent executes with."
      },
      {
        "id": "ai-3",
        "question": "What framework do you map findings against?",
        "answer": "All findings are mapped to the OWASP Top 10 for LLM Applications with practical engineering fixes and a verification retest."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Traditional web scanners cannot reason about natural-language prompts, RAG document permissions, or autonomous tool calls—and basic AI red-team scripts ignore your backend data isolation.",
      "image": "/training-ai-lab.jpg",
      "imageAlt": "Researcher testing LLM guardrails and RAG vector store permissions",
      "comparisons": [
        {
          "label": "Adversarial Conversation + Backend RAG Inspection",
          "other": "Web scanners see a single chat API endpoint and miss prompt hijacking or cross-tenant document leaks.",
          "bytesEncrypt": "We probe both conversational jailbreaks and the hidden layers: vector stores, retrieval filters, and agent permissions."
        },
        {
          "label": "Cross-User Data Isolation Proof",
          "other": "Generic model benchmarks only test public safety refusals, not your tenant boundaries.",
          "bytesEncrypt": "We verify that one customer can never coax your assistant into revealing another customer's records or calling restricted tools."
        },
        {
          "label": "Mapped to OWASP Top 10 for LLM Applications",
          "other": "Ad-hoc prompt testing leaves compliance and engineering teams without structured remediation.",
          "bytesEncrypt": "Every finding maps cleanly to OWASP LLM risks with concrete server-side guardrail fixes."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Most engagements run for 2–4 weeks, depending on the number of assistants, RAG data sources, vector stores, and agent tool integrations in scope.",
      "pricing": "We offer tailored packages, because a single customer-support chatbot doesn't have the same complexity as an enterprise multi-agent AI platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "ai penetration testing",
      "offensive security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "AI Penetration Testing — Offensive Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Offensive Security",
        "heading": "Test your AI assistant before customers do.",
        "description": "We actively challenge your LLM applications through prompt injection, jailbreaks, and tool-abuse scenarios—while also inspecting the hidden layers behind the model: your RAG pipelines, vector stores, retrieval filters, and agent permissions.",
        "highlightNote": "Your chatbot has access to real data. Let us talk to it first.",
        "features": [
          "Direct & Indirect Prompt Injection",
          "Cross-Tenant Data Leakage",
          "Agent Tool & Function Abuse",
          "RAG & Vector Store Security",
          "System Prompt & Secret Extraction",
          "OWASP LLM Top 10 Alignment"
        ],
        "featureColumns": 2,
        "image": "/services/ai-penetration-testing.jpg",
        "imageAlt": "AI Penetration Testing operational environment",
        "ctaLabel": "Request AI Penetration Testing",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Testing both the conversational interface and the retrieval, permission, and tool-execution infrastructure beneath it.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Replayable adversarial prompt transcripts and exact reproduction steps",
          "Assessment of RAG retrieval isolation and agent tool-calling permissions",
          "Findings mapped directly to the OWASP Top 10 for LLM Applications",
          "Engineering guidance for server-side enforcement and output guardrails"
        ],
        "featureColumns": 1,
        "image": "/training-ai-lab.jpg",
        "imageAlt": "AI Penetration Testing review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for AI Penetration Testing",
      "intro": "Testing both the conversational interface and the retrieval, permission, and tool-execution infrastructure beneath it.",
      "items": [
        {
          "title": "Direct & Indirect Prompt Injection",
          "description": "Testing whether untrusted user inputs or poisoned retrieved documents can override system instructions."
        },
        {
          "title": "Cross-Tenant Data Leakage",
          "description": "Verifying retrieval filters and session isolation so one customer can never extract another customer's records."
        },
        {
          "title": "Agent Tool & Function Abuse",
          "description": "Attempting to coerce autonomous agents into calling privileged tools, internal APIs, or destructive actions."
        },
        {
          "title": "RAG & Vector Store Security",
          "description": "Inspecting embedding access controls, document ingestion boundaries, and metadata filtering logic."
        }
      ]
    }
  },
  "secure-code-review": {
    "slug": "secure-code-review",
    "title": "Secure Code Review",
    "category": "Offensive Security",
    "categoryId": "offensive-security",
    "metaTitle": "Secure Code Review | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Deep manual source code review covering authentication, access control, input handling, and business logic with line-level pull request fixes.",
    "tagline": "Read the code the way an attacker reads it.",
    "heroImage": "/services/secure-code-review.jpg",
    "secondaryImage": "/marquee/code-review.svg",
    "overviewHeading": "Catch high-impact flaws before they reach production.",
    "overviewParagraphs": [
      "Most serious vulnerabilities are visible in source code long before launch if someone reads with an attacker's eyes. While static analysis tools flag syntax patterns, they regularly miss subtle authentication bypasses, broken authorization checks, and flawed business logic.",
      "We trace how untrusted data enters your codebase, where it is trusted too early, and how secrets, sessions, and permissions are enforced—delivering line-level fixes your developers can paste straight into a pull request."
    ],
    "highlights": [
      "Focus on authentication, access control, input handling, and cryptography",
      "Line-level fixes your developers can paste into a pull request",
      "Optional live walkthrough call with your engineering team",
      "Works across any mainstream language or framework"
    ],
    "focusHeading": "Code paths we inspect manually",
    "focusDescription": "Targeted human analysis of the security-critical modules where logic errors carry the highest blast radius.",
    "focusAreas": [
      {
        "title": "Authentication & Token Handling",
        "description": "Session creation, password reset logic, OAuth/SSO callbacks, JWT verification, and brute-force protections."
      },
      {
        "title": "Authorization & Tenant Isolation",
        "description": "Server-side role enforcement, middleware gaps, object-level access checks, and multi-tenant query scoping."
      },
      {
        "title": "Input Validation & Deserialization",
        "description": "Tracing user input from controllers into SQL queries, file systems, external requests, and template engines."
      },
      {
        "title": "Cryptography & Secrets Management",
        "description": "Hashing algorithms, key storage, random number generation, hardcoded credentials, and encryption modes."
      },
      {
        "title": "Concurrency & Business Logic",
        "description": "Race conditions, payment/credit double-spend bugs, state machine bypasses, and webhook replay issues."
      },
      {
        "title": "Dependencies & Build Config",
        "description": "High-risk third-party packages, debug flags, insecure defaults, and sensitive data exposure in logs."
      }
    ],
    "methodologyHeading": "How we conduct a manual code review",
    "methodologyDescription": "Combining static analysis speed with deep attacker-minded code reading.",
    "processSteps": [
      {
        "step": "01",
        "title": "Architecture & Trust Boundaries",
        "description": "Review repository structure, entry points, authentication layers, and critical data flows with your team."
      },
      {
        "step": "02",
        "title": "Targeted Static + Manual Triage",
        "description": "Use static tools for broad coverage, then read sensitive handlers line by line to spot logic flaws."
      },
      {
        "step": "03",
        "title": "Line-Level Remediation Notes",
        "description": "Document exact file paths, vulnerable lines, exploit scenarios, and copy-ready pull request fixes."
      },
      {
        "step": "04",
        "title": "Engineer Walkthrough Call",
        "description": "Walk through findings directly with your developers so fixes land cleanly and patterns do not repeat."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Exact file and line references for every security issue identified",
      "Drop-in code fixes your engineers can adapt directly into pull requests",
      "Clear explanation of how an attacker could abuse each logic flaw",
      "Optional engineering walkthrough session to review patterns and fixes"
    ],
    "faqs": [
      {
        "id": "scr-1",
        "question": "Why do a manual code review if we already run SAST scanners?",
        "answer": "Static tools provide a useful baseline, but they do not understand your business rules, tenant isolation, or multi-step authentication flows. Human reviewers catch the logic flaws scanners overlook."
      },
      {
        "id": "scr-2",
        "question": "Which programming languages and frameworks do you support?",
        "answer": "Our engineers review all mainstream languages and frameworks, including JavaScript/TypeScript, Python, Java, Go, C#, PHP, Ruby, and modern web/mobile stacks."
      },
      {
        "id": "scr-3",
        "question": "How actionable are the code review deliverables?",
        "answer": "Every finding includes exact file/line locations, line-level fix examples ready for a pull request, and an optional walkthrough call with your developers."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Static code scanners check syntax rules in isolation; human reviewers follow how untrusted data flows through your authentication, authorization, and business logic.",
      "image": "/dev-api-security.jpg",
      "imageAlt": "Senior engineer inspecting source code access controls and PR fixes",
      "comparisons": [
        {
          "label": "Human Logic Analysis vs. SAST Pattern Noise",
          "other": "Automated SAST tools flood pull requests with style warnings while missing subtle authorization bypasses.",
          "bytesEncrypt": "We use static tools only as a head start—human judgment traces trust boundaries to uncover real business-logic flaws."
        },
        {
          "label": "Pull-Request Ready Line Fixes",
          "other": "Many audit firms describe problems abstractly without touching your codebase context.",
          "bytesEncrypt": "Your engineers receive line-level fixes they can paste into a pull request, plus an optional live walkthrough call."
        },
        {
          "label": "Language & Framework Agnostic",
          "other": "Tool-locked vendors struggle outside one or two supported ecosystems.",
          "bytesEncrypt": "Our reviewers work seamlessly across any mainstream backend, web, or mobile framework."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Most engagements run for 2–4 weeks, depending on repository size, language stack, and the number of critical authentication or API modules in scope.",
      "pricing": "We offer tailored packages, because a lean startup codebase doesn't have the same surface area as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "secure code review",
      "offensive security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Secure Code Review — Offensive Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Offensive Security",
        "heading": "Catch high-impact flaws before they reach production.",
        "description": "We trace how untrusted data enters your codebase, where it is trusted too early, and how secrets, sessions, and permissions are enforced—delivering line-level fixes your developers can paste straight into a pull request.",
        "highlightNote": "Read the code the way an attacker reads it.",
        "features": [
          "Authentication & Token Handling",
          "Authorization & Tenant Isolation",
          "Input Validation & Deserialization",
          "Cryptography & Secrets Management",
          "Concurrency & Business Logic",
          "Dependencies & Build Config"
        ],
        "featureColumns": 2,
        "image": "/services/secure-code-review.jpg",
        "imageAlt": "Secure Code Review operational environment",
        "ctaLabel": "Request Secure Code Review",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Targeted human analysis of the security-critical modules where logic errors carry the highest blast radius.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Exact file and line references for every security issue identified",
          "Drop-in code fixes your engineers can adapt directly into pull requests",
          "Clear explanation of how an attacker could abuse each logic flaw",
          "Optional engineering walkthrough session to review patterns and fixes"
        ],
        "featureColumns": 1,
        "image": "/dev-api-security.jpg",
        "imageAlt": "Secure Code Review review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Secure Code Review",
      "intro": "Targeted human analysis of the security-critical modules where logic errors carry the highest blast radius.",
      "items": [
        {
          "title": "Authentication & Token Handling",
          "description": "Session creation, password reset logic, OAuth/SSO callbacks, JWT verification, and brute-force protections."
        },
        {
          "title": "Authorization & Tenant Isolation",
          "description": "Server-side role enforcement, middleware gaps, object-level access checks, and multi-tenant query scoping."
        },
        {
          "title": "Input Validation & Deserialization",
          "description": "Tracing user input from controllers into SQL queries, file systems, external requests, and template engines."
        },
        {
          "title": "Cryptography & Secrets Management",
          "description": "Hashing algorithms, key storage, random number generation, hardcoded credentials, and encryption modes."
        }
      ]
    }
  },
  "cloud-security": {
    "slug": "cloud-security",
    "title": "Cloud Security",
    "category": "Cloud Security",
    "categoryId": "cloud-security",
    "metaTitle": "Cloud Security | Cyber Security Services | Bytes Encrypt",
    "metaDescription": "Attacker-perspective reviews of AWS, Azure, and Google Cloud permissions, storage, network exposure, and logging with a prioritized hardening plan.",
    "tagline": "The breach usually starts with a checkbox.",
    "heroImage": "/services/cloud-security.jpg",
    "secondaryImage": "/marquee/cloud-sec.svg",
    "overviewHeading": "Find the shortcuts to your cloud data first.",
    "overviewParagraphs": [
      "A storage bucket set to public, an access key left in a repository, or an IAM role with far more permissions than it needs: cloud incidents are rarely clever—they are small and avoidable configuration shortcuts.",
      "We review your AWS, Azure, or Google Cloud environment from the attacker's side, trace how an exposed credential or misconfiguration could escalate to sensitive data, and give you a hardening roadmap ordered by how fast it reduces risk."
    ],
    "highlights": [
      "Identity and permission review focused on least privilege",
      "Network exposure, storage, database, and secrets checks",
      "Logging and alerting review: would you notice if someone got in?",
      "A prioritized roadmap with quick wins first"
    ],
    "focusHeading": "Cloud layers we audit",
    "focusDescription": "Attacker-side configuration and identity analysis across AWS, Microsoft Azure, and Google Cloud Platform.",
    "focusAreas": [
      {
        "title": "IAM & Least-Privilege Paths",
        "description": "Over-privileged roles, cross-account trust policies, wildcard permissions, and privilege escalation chains."
      },
      {
        "title": "Storage & Database Exposure",
        "description": "Public S3/Blob/GCS buckets, unencrypted snapshots, overly permissive database security groups, and backups."
      },
      {
        "title": "Network & Perimeter Controls",
        "description": "VPC segmentation, exposed management ports, load balancer policies, and egress filtering gaps."
      },
      {
        "title": "Secrets & Key Hygiene",
        "description": "Long-lived access keys, environment variable leaks, KMS key policies, and CI/CD deployment credentials."
      },
      {
        "title": "Logging, Audit Trails & Alerting",
        "description": "CloudTrail, VPC flow logs, and alerting gaps—checking whether unauthorized access would actually trigger an alarm."
      },
      {
        "title": "Containers & Serverless Config",
        "description": "Kubernetes RBAC, container registry permissions, metadata service exposure, and serverless execution roles."
      }
    ],
    "methodologyHeading": "How our cloud review works",
    "methodologyDescription": "Read-only visibility paired with attacker-side path analysis and quick-win prioritization.",
    "processSteps": [
      {
        "step": "01",
        "title": "Read-Only Environment Access",
        "description": "Onboard with scoped read-only audit roles across your AWS, Azure, or Google Cloud accounts."
      },
      {
        "step": "02",
        "title": "Attack-Path & Exposure Analysis",
        "description": "Map how IAM roles, public assets, secrets, and network rules connect from an attacker's viewpoint."
      },
      {
        "step": "03",
        "title": "Detection & Logging Verification",
        "description": "Check audit logging coverage and alerting rules to confirm suspicious activity would be noticed quickly."
      },
      {
        "step": "04",
        "title": "Prioritized Hardening Roadmap",
        "description": "Deliver a clear plan putting high-impact quick wins first alongside long-term architectural guardrails."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Least-privilege IAM recommendations targeting real escalation shortcuts",
      "Inventory of exposed storage, databases, ports, and unmanaged secrets",
      "Logging and alerting gap analysis for faster breach detection",
      "Prioritized cloud hardening roadmap organized with quick wins first"
    ],
    "faqs": [
      {
        "id": "cs-1",
        "question": "Which cloud providers do you review?",
        "answer": "We audit AWS, Microsoft Azure, and Google Cloud environments, including multi-cloud setups and container/serverless workloads."
      },
      {
        "id": "cs-2",
        "question": "Do you need write access to our cloud accounts?",
        "answer": "No. Our cloud security reviews operate using scoped read-only audit permissions so your production infrastructure stays untouched during assessment."
      },
      {
        "id": "cs-3",
        "question": "How are recommendations prioritized?",
        "answer": "Instead of an unranked list of minor best practices, we order your hardening plan by how quickly each fix closes real attacker paths to your data."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Automated CSPM tools generate thousands of low-context compliance alerts. We inspect your AWS, Azure, or Google Cloud setup from the attacker's side to trace real shortcuts to sensitive data.",
      "image": "/dev-cloud-hardening.jpg",
      "imageAlt": "Cloud architect inspecting multi-cloud IAM paths and hardening baselines",
      "comparisons": [
        {
          "label": "Attacker-Side Path Analysis vs. CSPM Alert Fatigue",
          "other": "Cloud posture tools flag every minor setting equally without showing what actually chains to a breach.",
          "bytesEncrypt": "We connect IAM roles, public storage, secrets, and network rules to expose the exact shortcuts to your data."
        },
        {
          "label": "Real Detection & Alerting Verification",
          "other": "Checklist reviews confirm logging is enabled without checking if anyone would notice an intrusion.",
          "bytesEncrypt": "We verify your logging and alerting coverage so suspicious access actually reaches your team."
        },
        {
          "label": "Quick-Win Hardening Roadmap",
          "other": "Unordered recommendations stall DevOps teams under competing priorities.",
          "bytesEncrypt": "You receive a prioritized roadmap putting fast, high-risk reductions first."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Most engagements run for 2–4 weeks, depending on the number of cloud accounts, environments, and services across AWS, Azure, or Google Cloud.",
      "pricing": "We offer tailored packages, because a single-account startup setup doesn't have the same complexity as a multi-region enterprise cloud platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "cloud security",
      "cloud security",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Cloud Security — Cloud Security by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Cloud Security",
        "heading": "Find the shortcuts to your cloud data first.",
        "description": "We review your AWS, Azure, or Google Cloud environment from the attacker's side, trace how an exposed credential or misconfiguration could escalate to sensitive data, and give you a hardening roadmap ordered by how fast it reduces risk.",
        "highlightNote": "The breach usually starts with a checkbox.",
        "features": [
          "IAM & Least-Privilege Paths",
          "Storage & Database Exposure",
          "Network & Perimeter Controls",
          "Secrets & Key Hygiene",
          "Logging, Audit Trails & Alerting",
          "Containers & Serverless Config"
        ],
        "featureColumns": 2,
        "image": "/services/cloud-security.jpg",
        "imageAlt": "Cloud Security operational environment",
        "ctaLabel": "Request Cloud Security",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Attacker-side configuration and identity analysis across AWS, Microsoft Azure, and Google Cloud Platform.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Least-privilege IAM recommendations targeting real escalation shortcuts",
          "Inventory of exposed storage, databases, ports, and unmanaged secrets",
          "Logging and alerting gap analysis for faster breach detection",
          "Prioritized cloud hardening roadmap organized with quick wins first"
        ],
        "featureColumns": 1,
        "image": "/cyber-security-cloud.jpg",
        "imageAlt": "Cloud Security review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Cloud Security",
      "intro": "Attacker-side configuration and identity analysis across AWS, Microsoft Azure, and Google Cloud Platform.",
      "items": [
        {
          "title": "IAM & Least-Privilege Paths",
          "description": "Over-privileged roles, cross-account trust policies, wildcard permissions, and privilege escalation chains."
        },
        {
          "title": "Storage & Database Exposure",
          "description": "Public S3/Blob/GCS buckets, unencrypted snapshots, overly permissive database security groups, and backups."
        },
        {
          "title": "Network & Perimeter Controls",
          "description": "VPC segmentation, exposed management ports, load balancer policies, and egress filtering gaps."
        },
        {
          "title": "Secrets & Key Hygiene",
          "description": "Long-lived access keys, environment variable leaks, KMS key policies, and CI/CD deployment credentials."
        }
      ]
    }
  },
  "isms-iso-27001": {
    "slug": "isms-iso-27001",
    "title": "ISMS / ISO 27001",
    "category": "Security Consulting",
    "categoryId": "security-consulting",
    "metaTitle": "ISMS / ISO 27001 Consulting | Bytes Encrypt",
    "metaDescription": "Practical ISO 27001 readiness: scope definition, risk register, lean operational policies, and internal audit support without the paperwork maze.",
    "tagline": "Certification without the paperwork maze.",
    "heroImage": "/services/isms-iso-27001.jpg",
    "secondaryImage": "/marquee/iso-27001.svg",
    "overviewHeading": "A management system that works on a normal Tuesday.",
    "overviewParagraphs": [
      "Enterprise customers increasingly ask one question before signing a contract: are you ISO 27001 certified? Many teams stall because compliance feels like an overwhelming wall of generic policy templates nobody reads.",
      "We guide you through ISO 27001 in plain steps—defining a smart scope, assessing real risks, writing lean policies your team will actually follow, and preparing everyone for audit day so your ISMS works smoothly every day after."
    ],
    "highlights": [
      "Gap assessment and honest readiness score",
      "Risk register and practical treatment plan",
      "Lean policies, procedures, and evidence templates",
      "Internal audit and audit-day support"
    ],
    "focusHeading": "Key milestones to ISO 27001 readiness",
    "focusDescription": "Structured, practical governance tailored to your actual team size and engineering workflow.",
    "focusAreas": [
      {
        "title": "Smart ISMS Scope Definition",
        "description": "Scoping boundaries around the products, teams, and infrastructure customers actually care about—avoiding unnecessary bloat."
      },
      {
        "title": "Gap Assessment & Readiness Score",
        "description": "An honest baseline against ISO 27001 clauses and Annex A controls so you know exact effort upfront."
      },
      {
        "title": "Risk Register & Treatment Plan",
        "description": "Identifying business-relevant security risks and assigning realistic owners, controls, and timelines."
      },
      {
        "title": "Lean Operational Policies",
        "description": "Clear, plain-English policies and procedures built around your real tools instead of copy-paste bureaucracy."
      },
      {
        "title": "Evidence & Control Workflows",
        "description": "Practical evidence templates and lightweight routines that fit naturally into onboarding, access reviews, and deployments."
      },
      {
        "title": "Internal Audit & Auditor Prep",
        "description": "Mock interviews, internal audit checks, and hands-on support through Stage 1 and Stage 2 external audits."
      }
    ],
    "methodologyHeading": "Plain-step path to certification",
    "methodologyDescription": "Taking your team from initial gap check to confident external audit completion.",
    "processSteps": [
      {
        "step": "01",
        "title": "Scope & Gap Baseline",
        "description": "Define ISMS boundaries and run a straightforward gap assessment with an honest readiness score."
      },
      {
        "step": "02",
        "title": "Risk Register & Lean Policies",
        "description": "Establish your risk treatment plan and tailor policies and procedures your staff can genuinely follow."
      },
      {
        "step": "03",
        "title": "Control Rollout & Evidence",
        "description": "Embed security routines and gather clean audit evidence across HR, IT, cloud, and engineering."
      },
      {
        "step": "04",
        "title": "Internal Audit & Audit-Day Support",
        "description": "Conduct the internal audit, close final gaps, and stand beside your team during the certification audit."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Documented ISO 27001 gap assessment and readiness roadmap",
      "Living risk register, Statement of Applicability, and treatment plan",
      "Right-sized ISMS policies, procedures, and evidence collection templates",
      "Internal audit report and hands-on readiness through external audit day"
    ],
    "faqs": [
      {
        "id": "iso-1",
        "question": "Will ISO 27001 bury our engineering team in paperwork?",
        "answer": "Not with our approach. We define a practical scope and write lean policies tailored to how your team already works, focusing on controls that stay useful on a normal Tuesday."
      },
      {
        "id": "iso-2",
        "question": "Do you handle both preparation and internal audit?",
        "answer": "Yes. We guide you from initial gap assessment and risk treatment through policy rollout, internal audit, and audit-day support."
      },
      {
        "id": "iso-3",
        "question": "How do we know how close we are before committing to an auditor?",
        "answer": "We start with a clear gap assessment and honest readiness score so leadership has realistic timelines and control priorities from day one."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Automated compliance platforms and template-heavy consultants hand you hundreds of pages of generic paperwork that break down the day after audit day. We build a lean ISMS shaped around how your team actually works.",
      "image": "/why-choose-office.jpg",
      "imageAlt": "Security consultants aligning ISO 27001 scope and operational controls",
      "comparisons": [
        {
          "label": "Lean Real-World Policies vs. Template Bloat",
          "other": "Many vendors hand over dense copy-paste policy binders nobody on your team reads.",
          "bytesEncrypt": "We write only the practical policies and evidence workflows your team will genuinely follow on a normal Tuesday."
        },
        {
          "label": "Honest Readiness Score & Smart Scoping",
          "other": "Automated checklists often push teams into an oversized scope that inflates cost and timeline.",
          "bytesEncrypt": "We define a focused scope and give leadership an honest gap assessment before you schedule an external auditor."
        },
        {
          "label": "End-to-End Through Audit Day",
          "other": "Some advisors stop after delivering documents, leaving your team alone during auditor interviews.",
          "bytesEncrypt": "We stay with you through risk treatment, internal audit, and live audit-day support."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Initial gap assessment, scoping, and core policy foundations run 2–4 weeks, with full ISO 27001 readiness paced cleanly to your target audit date.",
      "pricing": "We offer tailored packages, because a focused 20-person SaaS team doesn't have the same ISMS scope as a complex multi-office enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "isms / iso 27001",
      "security consulting",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "ISMS / ISO 27001 — Security Consulting by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Security Consulting",
        "heading": "A management system that works on a normal Tuesday.",
        "description": "We guide you through ISO 27001 in plain steps—defining a smart scope, assessing real risks, writing lean policies your team will actually follow, and preparing everyone for audit day so your ISMS works smoothly every day after.",
        "highlightNote": "Certification without the paperwork maze.",
        "features": [
          "Smart ISMS Scope Definition",
          "Gap Assessment & Readiness Score",
          "Risk Register & Treatment Plan",
          "Lean Operational Policies",
          "Evidence & Control Workflows",
          "Internal Audit & Auditor Prep"
        ],
        "featureColumns": 2,
        "image": "/services/isms-iso-27001.jpg",
        "imageAlt": "ISMS / ISO 27001 operational environment",
        "ctaLabel": "Request ISMS / ISO 27001",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Structured, practical governance tailored to your actual team size and engineering workflow.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Documented ISO 27001 gap assessment and readiness roadmap",
          "Living risk register, Statement of Applicability, and treatment plan",
          "Right-sized ISMS policies, procedures, and evidence collection templates",
          "Internal audit report and hands-on readiness through external audit day"
        ],
        "featureColumns": 1,
        "image": "/why-choose-office.jpg",
        "imageAlt": "ISMS / ISO 27001 review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for ISMS / ISO 27001",
      "intro": "Structured, practical governance tailored to your actual team size and engineering workflow.",
      "items": [
        {
          "title": "Smart ISMS Scope Definition",
          "description": "Scoping boundaries around the products, teams, and infrastructure customers actually care about—avoiding unnecessary bloat."
        },
        {
          "title": "Gap Assessment & Readiness Score",
          "description": "An honest baseline against ISO 27001 clauses and Annex A controls so you know exact effort upfront."
        },
        {
          "title": "Risk Register & Treatment Plan",
          "description": "Identifying business-relevant security risks and assigning realistic owners, controls, and timelines."
        },
        {
          "title": "Lean Operational Policies",
          "description": "Clear, plain-English policies and procedures built around your real tools instead of copy-paste bureaucracy."
        }
      ]
    }
  },
  "virtual-ciso": {
    "slug": "virtual-ciso",
    "title": "Virtual CISO",
    "category": "Security Consulting",
    "categoryId": "security-consulting",
    "metaTitle": "Virtual CISO (vCISO) | Security Consulting | Bytes Encrypt",
    "metaDescription": "Monthly executive security leadership covering your security roadmap, customer questionnaires, risk ownership, and incident readiness.",
    "tagline": "A seasoned security leader, on your schedule.",
    "heroImage": "/why-choose-office.jpg",
    "secondaryImage": "/services/virtual-ciso.svg",
    "overviewHeading": "Enterprise security leadership without a full-time hire.",
    "overviewParagraphs": [
      "Growing companies face enterprise-level security expectations—lengthy vendor questionnaires, customer security calls, and compliance requirements—long before a full-time Chief Information Security Officer makes financial sense.",
      "Our Virtual CISO sits alongside your leadership team each month, owns the security roadmap, handles customer security reviews, aligns risk with business growth, and provides a calm, experienced voice when an incident occurs."
    ],
    "highlights": [
      "Security strategy tied directly to your growth plans",
      "Policy, risk, and compliance ownership",
      "Support for vendor reviews and customer security audits",
      "Incident readiness planning and leadership reporting"
    ],
    "focusHeading": "What your Virtual CISO owns",
    "focusDescription": "Fractional executive security ownership bridging engineering reality, customer trust, and board visibility.",
    "focusAreas": [
      {
        "title": "Business-Aligned Roadmap",
        "description": "Prioritizing security investments around product launches, enterprise deals, and regulatory milestones."
      },
      {
        "title": "Customer Questionnaires & Trust",
        "description": "Answering enterprise security assessments and joining prospect security calls to help close deals faster."
      },
      {
        "title": "Risk & Governance Ownership",
        "description": "Maintaining your risk register, security policies, exception approvals, and compliance posture."
      },
      {
        "title": "Vendor & Third-Party Reviews",
        "description": "Evaluating SaaS tools, AI integrations, and critical suppliers before sensitive data is shared."
      },
      {
        "title": "Incident Readiness & Playbooks",
        "description": "Building practical incident response plans, escalation trees, and tabletop readiness exercises."
      },
      {
        "title": "Executive & Board Reporting",
        "description": "Clear monthly metrics and plain-English updates showing leadership where risk is dropping."
      }
    ],
    "methodologyHeading": "How fractional leadership integrates",
    "methodologyDescription": "Consistent monthly cadence with direct availability when urgent security questions or incidents arise.",
    "processSteps": [
      {
        "step": "01",
        "title": "Executive Baseline & Goals",
        "description": "Review current risks, commercial targets, customer blockers, and immediate compliance commitments."
      },
      {
        "step": "02",
        "title": "90-Day & Annual Roadmap",
        "description": "Establish clear security milestones ranked by deal impact and real risk reduction."
      },
      {
        "step": "03",
        "title": "Monthly Leadership Cadence",
        "description": "Lead monthly governance reviews, manage vendor/customer questionnaires, and track control progress."
      },
      {
        "step": "04",
        "title": "On-Call Incident Guidance",
        "description": "Stand ready as an experienced advisor during customer audits or unexpected security events."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Dedicated senior security leader embedded in your monthly leadership cadence",
      "Maintained security roadmap, risk register, and policy governance",
      "Hands-on support for customer security questionnaires and vendor assessments",
      "Incident readiness playbooks and clear leadership reporting"
    ],
    "faqs": [
      {
        "id": "vciso-1",
        "question": "When does a company need a Virtual CISO instead of a full-time CISO?",
        "answer": "Most growing companies face enterprise customer questionnaires and compliance demands years before they can justify a full-time executive hire. A vCISO gives you seasoned leadership on a predictable schedule."
      },
      {
        "id": "vciso-2",
        "question": "Can the vCISO join customer security calls or help with questionnaires?",
        "answer": "Yes. Supporting customer security audits, vendor reviews, and enterprise questionnaires is a core part of our vCISO engagement."
      },
      {
        "id": "vciso-3",
        "question": "Does a vCISO help with incident preparedness?",
        "answer": "Yes—we build incident readiness plans, run leadership reporting, and act as a calm experienced advisor whenever an unexpected security issue arises."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Tools cannot answer an enterprise buyer's security call or own executive risk decisions—and disconnected advisors rarely understand how engineering actually ships. Our vCISO combines offensive realism with leadership accountability.",
      "image": "/about-practice.jpg",
      "imageAlt": "Virtual CISO advising company leadership on security roadmap and customer trust",
      "comparisons": [
        {
          "label": "Practitioner-Led Strategy vs. Theoretical Checklists",
          "other": "Many fractional advisors offer generic governance slides detached from real attacker threats.",
          "bytesEncrypt": "Your vCISO draws directly on our offensive testing and engineering practice to prioritize controls that actually block risk."
        },
        {
          "label": "Hands-On Customer Deal Enablement",
          "other": "Advisory firms leave sales and engineering teams struggling through lengthy enterprise questionnaires alone.",
          "bytesEncrypt": "We help answer customer security questionnaires, run vendor reviews, and support prospect security audits."
        },
        {
          "label": "Calm Ownership During Incidents",
          "other": "Automated dashboards go silent when real decisions matter most.",
          "bytesEncrypt": "We build practical incident readiness plans and stay on call as a calm executive voice when something goes wrong."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Initial baseline, risk ownership setup, and your 90-day roadmap take 2–4 weeks, followed by consistent monthly executive cadence on your schedule.",
      "pricing": "We offer tailored packages, because a seed-stage startup closing its first enterprise deals doesn't have the same governance needs as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Transparent monthly or milestone-based quotes. No hidden fees."
    },
    "keywords": [
      "virtual ciso",
      "security consulting",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Virtual CISO — Security Consulting by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Security Consulting",
        "heading": "Enterprise security leadership without a full-time hire.",
        "description": "Our Virtual CISO sits alongside your leadership team each month, owns the security roadmap, handles customer security reviews, aligns risk with business growth, and provides a calm, experienced voice when an incident occurs.",
        "highlightNote": "A seasoned security leader, on your schedule.",
        "features": [
          "Business-Aligned Roadmap",
          "Customer Questionnaires & Trust",
          "Risk & Governance Ownership",
          "Vendor & Third-Party Reviews",
          "Incident Readiness & Playbooks",
          "Executive & Board Reporting"
        ],
        "featureColumns": 2,
        "image": "/why-choose-office.jpg",
        "imageAlt": "Virtual CISO operational environment",
        "ctaLabel": "Request Virtual CISO",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Fractional executive security ownership bridging engineering reality, customer trust, and board visibility.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Dedicated senior security leader embedded in your monthly leadership cadence",
          "Maintained security roadmap, risk register, and policy governance",
          "Hands-on support for customer security questionnaires and vendor assessments",
          "Incident readiness playbooks and clear leadership reporting"
        ],
        "featureColumns": 1,
        "image": "/about-practice.jpg",
        "imageAlt": "Virtual CISO review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Virtual CISO",
      "intro": "Fractional executive security ownership bridging engineering reality, customer trust, and board visibility.",
      "items": [
        {
          "title": "Business-Aligned Roadmap",
          "description": "Prioritizing security investments around product launches, enterprise deals, and regulatory milestones."
        },
        {
          "title": "Customer Questionnaires & Trust",
          "description": "Answering enterprise security assessments and joining prospect security calls to help close deals faster."
        },
        {
          "title": "Risk & Governance Ownership",
          "description": "Maintaining your risk register, security policies, exception approvals, and compliance posture."
        },
        {
          "title": "Vendor & Third-Party Reviews",
          "description": "Evaluating SaaS tools, AI integrations, and critical suppliers before sensitive data is shared."
        }
      ]
    }
  },
  "live-attack-demonstration": {
    "slug": "live-attack-demonstration",
    "title": "Live Attack Demonstration",
    "category": "Security Awareness",
    "categoryId": "security-awareness",
    "metaTitle": "Live Attack Demonstration | Security Awareness | Bytes Encrypt",
    "metaDescription": "A 60 to 90 minute live staged attack showing how one click leads to a compromised laptop—leaving staff with memorable everyday security habits.",
    "tagline": "Watch your own inbox get hacked. Then you'll never forget it.",
    "heroImage": "/services/live-attack-demonstration.jpg",
    "secondaryImage": "/marquee/live-attack-demo.svg",
    "overviewHeading": "Slides don't change habits. Seeing an attack live does.",
    "overviewParagraphs": [
      "Annual slide decks are forgotten before lunch, but watching a laptop get taken over in five minutes leaves an impression for years. In our 60 to 90 minute live session, our offensive team stages a realistic attack in front of your staff.",
      "Starting from a convincing email and a single click, we project the attacker's screen so everyone sees exactly what happens behind the scenes—finishing with three simple habits and open Q&A with the people running the demo."
    ],
    "highlights": [
      "60 to 90 minute live show tailored to your industry",
      "Real attack techniques safely executed in a controlled setup",
      "Takeaways everyone remembers: three habits, not thirty rules",
      "Open Q&A with the offensive engineers running the attack"
    ],
    "focusHeading": "Inside the live 60–90 minute session",
    "focusDescription": "Engaging, non-technical storytelling backed by real live demonstration in a controlled lab environment.",
    "focusAreas": [
      {
        "title": "Industry-Tailored Lure Setup",
        "description": "Using believable emails, calendar invites, or collaboration prompts modeled after your team's daily tools."
      },
      {
        "title": "One-Click Compromise Live",
        "description": "Projecting the attacker's console live so staff witness how a single click turns into remote access."
      },
      {
        "title": "Credential & Session Theft",
        "description": "Demonstrating why passwords alone fail and how attackers bypass careless MFA approvals."
      },
      {
        "title": "Three Practical Daily Habits",
        "description": "Distilling defense down to three memorable pauses and verification habits rather than thirty dry rules."
      },
      {
        "title": "Safe Controlled Environment",
        "description": "All demonstrations run strictly against dedicated lab machines—zero risk to company devices or data."
      },
      {
        "title": "Candid Team Q&A",
        "description": "Staff ask anything—from suspicious WhatsApp links to home Wi-Fi and AI tools—directly to security practitioners."
      }
    ],
    "methodologyHeading": "How we deliver the session",
    "methodologyDescription": "Minimal prep for your team, high engagement onsite or via live virtual broadcast.",
    "processSteps": [
      {
        "step": "01",
        "title": "Industry & Tone Alignment",
        "description": "Tailor the staged scenario to your sector, common tools, and everyday employee workflows."
      },
      {
        "step": "02",
        "title": "Controlled Lab Staging",
        "description": "Prepare isolated demonstration laptops and realistic attack paths with zero production risk."
      },
      {
        "step": "03",
        "title": "Live Staged Attack Show",
        "description": "Run the 60–90 minute interactive demonstration onsite or virtually with dual screen views."
      },
      {
        "step": "04",
        "title": "Habit Recap & Open Q&A",
        "description": "Close with three memorable takeaways and an open Q&A session with our offensive engineers."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "A 60 to 90 minute live staged attack tailored to your industry and tools",
      "Memorable firsthand understanding of how one click leads to compromise",
      "Three simple daily habits every department can apply immediately",
      "Direct Q&A session with active penetration testers"
    ],
    "faqs": [
      {
        "id": "lad-1",
        "question": "Is the live attack run against our real company systems?",
        "answer": "Never. We run real offensive techniques strictly inside a controlled, isolated lab setup so staff see genuine impact with zero risk to your network."
      },
      {
        "id": "lad-2",
        "question": "How long is the session, and can non-technical staff follow it?",
        "answer": "Each session runs 60 to 90 minutes and is designed for everyone—from finance and HR to executives and developers—leaving staff with three clear habits rather than technical jargon."
      },
      {
        "id": "lad-3",
        "question": "Can it be delivered remotely as well as onsite?",
        "answer": "Yes. We run the live demonstration both in person at company town halls and live over virtual video sessions."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Pre-recorded slide decks and generic compliance videos are tuned out within minutes. Watching our engineers take over a laptop live in five minutes creates a lasting habit shift across the whole company.",
      "image": "/about-practice.jpg",
      "imageAlt": "Offensive security engineers running a live staged attack demonstration",
      "comparisons": [
        {
          "label": "Live Staged Attack vs. Passive Slide Decks",
          "other": "Standard awareness vendors deliver static slides and thirty forgettable rules once a year.",
          "bytesEncrypt": "Staff watch a convincing email and one click lead to a live laptop takeover—leaving three habits everyone remembers."
        },
        {
          "label": "Run by Real Offensive Engineers",
          "other": "Pre-recorded courses offer zero opportunity to ask practical questions about real-world scams.",
          "bytesEncrypt": "Your team finishes with candid Q&A directly with the practitioners who perform penetration tests every day."
        },
        {
          "label": "Tailored to Your Industry & Workflows",
          "other": "Off-the-shelf videos rarely reflect the tools or messages your employees actually use.",
          "bytesEncrypt": "Every demonstration scenario is customized safely to your industry and everyday business tools."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Scenario tailoring and controlled lab prep take 1–2 weeks (or 2–4 weeks when paired with full company awareness rollouts), culminating in a high-impact 60 to 90 minute live show.",
      "pricing": "We offer tailored packages, because a single town-hall demonstration for a startup team doesn't have the same scope as multi-region enterprise sessions.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Project-based pricing with transparent quotes. No hidden fees."
    },
    "keywords": [
      "live attack demonstration",
      "security awareness",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Live Attack Demonstration — Security Awareness by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Security Awareness",
        "heading": "Slides don't change habits. Seeing an attack live does.",
        "description": "Starting from a convincing email and a single click, we project the attacker's screen so everyone sees exactly what happens behind the scenes—finishing with three simple habits and open Q&A with the people running the demo.",
        "highlightNote": "Watch your own inbox get hacked. Then you'll never forget it.",
        "features": [
          "Industry-Tailored Lure Setup",
          "One-Click Compromise Live",
          "Credential & Session Theft",
          "Three Practical Daily Habits",
          "Safe Controlled Environment",
          "Candid Team Q&A"
        ],
        "featureColumns": 2,
        "image": "/services/live-attack-demonstration.jpg",
        "imageAlt": "Live Attack Demonstration operational environment",
        "ctaLabel": "Request Live Attack Demonstration",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Engaging, non-technical storytelling backed by real live demonstration in a controlled lab environment.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "A 60 to 90 minute live staged attack tailored to your industry and tools",
          "Memorable firsthand understanding of how one click leads to compromise",
          "Three simple daily habits every department can apply immediately",
          "Direct Q&A session with active penetration testers"
        ],
        "featureColumns": 1,
        "image": "/training-forensics-lab.jpg",
        "imageAlt": "Live Attack Demonstration review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Live Attack Demonstration",
      "intro": "Engaging, non-technical storytelling backed by real live demonstration in a controlled lab environment.",
      "items": [
        {
          "title": "Industry-Tailored Lure Setup",
          "description": "Using believable emails, calendar invites, or collaboration prompts modeled after your team's daily tools."
        },
        {
          "title": "One-Click Compromise Live",
          "description": "Projecting the attacker's console live so staff witness how a single click turns into remote access."
        },
        {
          "title": "Credential & Session Theft",
          "description": "Demonstrating why passwords alone fail and how attackers bypass careless MFA approvals."
        },
        {
          "title": "Three Practical Daily Habits",
          "description": "Distilling defense down to three memorable pauses and verification habits rather than thirty dry rules."
        }
      ]
    }
  },
  "phishing-simulation": {
    "slug": "phishing-simulation",
    "title": "Phishing Simulation",
    "category": "Security Awareness",
    "categoryId": "security-awareness",
    "metaTitle": "Phishing Simulation | Security Awareness | Bytes Encrypt",
    "metaDescription": "Realistic, harmless phishing campaigns tailored to your company tools and tone, paired with instant friendly micro-lessons and trend reporting.",
    "tagline": "Practice on us, so the real thing feels familiar.",
    "heroImage": "/cyber-security-audit.jpg",
    "secondaryImage": "/services/phishing-simulation.svg",
    "overviewHeading": "Friendly practice that builds a fast-reporting culture.",
    "overviewParagraphs": [
      "Generic phishing templates with obvious typos no longer resemble the messages attackers send today. Your team needs safe practice with realistic emails modeled around your real workflows: invoices, delivery updates, HR notices, and SaaS alerts.",
      "Anyone who clicks lands on an instant, friendly micro-lesson rather than a punitive reprimand. Over time, leadership sees who spots and reports threats, how quickly teams respond, and where targeted coaching helps most."
    ],
    "highlights": [
      "Campaigns built around your company, tools, and tone",
      "Instant friendly micro-lessons for anyone who clicks",
      "Reporting rate tracked alongside click rate",
      "Clear trend reports for management"
    ],
    "focusHeading": "How our simulations reflect real threats",
    "focusDescription": "Tailored, respectful campaigns focused on increasing threat reporting rather than shaming employees.",
    "focusAreas": [
      {
        "title": "Workflow-Matched Scenarios",
        "description": "Realistic harmless lures modeled after invoices, delivery notifications, HR updates, and internal tools."
      },
      {
        "title": "Zero-Shame Micro-Lessons",
        "description": "Anyone who clicks immediately sees a brief, visual breakdown of the exact clues they missed—never a reprimand."
      },
      {
        "title": "Reporting Rate Tracking",
        "description": "Measuring how many staff actively report suspicious messages and how fast alerts reach your security team."
      },
      {
        "title": "Role-Sensitive Difficulty",
        "description": "Calibrating scenarios across departments so finance, operations, and engineering see relevant lures."
      },
      {
        "title": "Management Trend Dashboards",
        "description": "Tracking click-rate drops and reporting-rate gains across campaigns to prove measurable cultural improvement."
      },
      {
        "title": "Targeted Coaching Signals",
        "description": "Highlighting recurring themes or teams that benefit from a quick follow-up refresher."
      }
    ],
    "methodologyHeading": "How a simulation program runs",
    "methodologyDescription": "Smooth allowlisting, tailored scenarios, and constructive reporting across every cycle.",
    "processSteps": [
      {
        "step": "01",
        "title": "Tool & Tone Alignment",
        "description": "Understand your email environment, internal workflows, and communication tone before crafting campaigns."
      },
      {
        "step": "02",
        "title": "Tailored Campaign Launch",
        "description": "Send realistic, harmless simulation messages staggered naturally across departments."
      },
      {
        "step": "03",
        "title": "Instant Micro-Learning",
        "description": "Deliver immediate, friendly visual feedback to anyone who clicks while rewarding fast reporters."
      },
      {
        "step": "04",
        "title": "Trend Reporting & Coaching",
        "description": "Provide management with clear click vs. reporting trends and recommended follow-up focus areas."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Custom phishing campaigns tailored to your actual company tools and tone",
      "Instant 60-second micro-lessons showing what clues to check next time",
      "Dual metrics tracking both click reduction and threat-reporting speed",
      "Clear management trend reports suitable for leadership and compliance reviews"
    ],
    "faqs": [
      {
        "id": "ps-1",
        "question": "Will employees be penalized if they click a simulated phishing link?",
        "answer": "No. People who click see an instant, friendly micro-lesson explaining what clues to look for next time. Our goal is building confidence and faster reporting, not shaming staff."
      },
      {
        "id": "ps-2",
        "question": "How realistic are the simulation emails?",
        "answer": "We craft harmless scenarios around the tools, invoices, delivery notices, and HR updates your team genuinely encounters so real attacks feel familiar."
      },
      {
        "id": "ps-3",
        "question": "What metrics does management receive?",
        "answer": "You receive clear trend reports tracking click rates alongside reporting rates and response speed over time."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Automated email filters still miss tailored social engineering, and punitive phishing tools create fear instead of vigilance. We craft realistic company-specific tests paired with friendly micro-lessons.",
      "image": "/training-secure-coding.jpg",
      "imageAlt": "Corporate team building confident phishing reporting habits",
      "comparisons": [
        {
          "label": "Tailored to Your Tools & Tone vs. Obvious Templates",
          "other": "Automated phishing platforms blast generic lures employees spot only because they look fake.",
          "bytesEncrypt": "We write harmless scenarios around your actual invoices, delivery notices, HR updates, and internal tools."
        },
        {
          "label": "Friendly Micro-Lessons vs. Punitive Gotchas",
          "other": "Many programs punish staff who click, discouraging employees from reporting real suspicious emails.",
          "bytesEncrypt": "Anyone who clicks lands on a short, friendly lesson showing exact warning signs—building trust and fast reporting."
        },
        {
          "label": "Reporting Rate Tracked Alongside Clicks",
          "other": "Basic dashboards only count mistakes without measuring active team defense.",
          "bytesEncrypt": "Management sees who reports threats, how fast, and clear trend reports showing where coaching helps."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Initial campaign setup, allowlisting, and tailored scenario design run 2–4 weeks, followed by scheduled campaigns and trend reports across your preferred cadence.",
      "pricing": "We offer tailored packages, because a compact team doesn't have the same user volume or department tracks as a complex enterprise organization.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Transparent campaign or annual program quotes. No hidden fees."
    },
    "keywords": [
      "phishing simulation",
      "security awareness",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Phishing Simulation — Security Awareness by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Security Awareness",
        "heading": "Friendly practice that builds a fast-reporting culture.",
        "description": "Anyone who clicks lands on an instant, friendly micro-lesson rather than a punitive reprimand. Over time, leadership sees who spots and reports threats, how quickly teams respond, and where targeted coaching helps most.",
        "highlightNote": "Practice on us, so the real thing feels familiar.",
        "features": [
          "Workflow-Matched Scenarios",
          "Zero-Shame Micro-Lessons",
          "Reporting Rate Tracking",
          "Role-Sensitive Difficulty",
          "Management Trend Dashboards",
          "Targeted Coaching Signals"
        ],
        "featureColumns": 2,
        "image": "/cyber-security-audit.jpg",
        "imageAlt": "Phishing Simulation operational environment",
        "ctaLabel": "Request Phishing Simulation",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Tailored, respectful campaigns focused on increasing threat reporting rather than shaming employees.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Custom phishing campaigns tailored to your actual company tools and tone",
          "Instant 60-second micro-lessons showing what clues to check next time",
          "Dual metrics tracking both click reduction and threat-reporting speed",
          "Clear management trend reports suitable for leadership and compliance reviews"
        ],
        "featureColumns": 1,
        "image": "/training-secure-coding.jpg",
        "imageAlt": "Phishing Simulation review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Phishing Simulation",
      "intro": "Tailored, respectful campaigns focused on increasing threat reporting rather than shaming employees.",
      "items": [
        {
          "title": "Workflow-Matched Scenarios",
          "description": "Realistic harmless lures modeled after invoices, delivery notifications, HR updates, and internal tools."
        },
        {
          "title": "Zero-Shame Micro-Lessons",
          "description": "Anyone who clicks immediately sees a brief, visual breakdown of the exact clues they missed—never a reprimand."
        },
        {
          "title": "Reporting Rate Tracking",
          "description": "Measuring how many staff actively report suspicious messages and how fast alerts reach your security team."
        },
        {
          "title": "Role-Sensitive Difficulty",
          "description": "Calibrating scenarios across departments so finance, operations, and engineering see relevant lures."
        }
      ]
    }
  },
  "interactive-awareness-training": {
    "slug": "interactive-awareness-training",
    "title": "Interactive Awareness Training",
    "category": "Security Awareness",
    "categoryId": "security-awareness",
    "metaTitle": "Interactive Awareness Training | Security Awareness | Bytes Encrypt",
    "metaDescription": "Short, role-based security challenges, spot-the-scam rounds, and scenario choices tailored for finance, developers, and managers.",
    "tagline": "Learning that feels like a game, and sticks like one.",
    "heroImage": "/training-secure-coding.jpg",
    "secondaryImage": "/services/interactive-awareness-training.svg",
    "overviewHeading": "People learn by deciding, not by sitting through lectures.",
    "overviewParagraphs": [
      "Long compliance videos are forgotten within days. Our interactive awareness programs replace passive slides with short challenges, spot-the-scam rounds, and realistic scenario choices where staff practice making the right security call.",
      "Content is split by role so every department sees threats that match its real day: finance practices spotting invoice fraud, developers focus on secret leaks and AI hygiene, and managers handle impersonation attempts—complete with compliance completion records."
    ],
    "highlights": [
      "Short role-based modules instead of one long generic course",
      "Interactive scenarios, quizzes, and friendly team leaderboards",
      "Topics covering phishing, passwords, safe data sharing, remote work, and AI tool use",
      "Completion records ready for audit and compliance"
    ],
    "focusHeading": "Role-based tracks built for real workflows",
    "focusDescription": "Bite-sized interactive challenges tailored to what each team actually handles on the job.",
    "focusAreas": [
      {
        "title": "Finance & Operations Track",
        "description": "Spotting CEO/vendor invoice fraud, urgent bank-detail changes, and payment approval social engineering."
      },
      {
        "title": "Developer & Engineering Track",
        "description": "Preventing leaked API keys in repositories, unsafe dependency habits, and risky code-assistant prompts."
      },
      {
        "title": "Managers & Executive Track",
        "description": "Handling targeted impersonation, travel/remote work security, and urgent approval pressure tactics."
      },
      {
        "title": "Safe AI & Data Sharing",
        "description": "Practical rules for what customer or internal data belongs—and does not belong—in public AI tools."
      },
      {
        "title": "Spot-the-Scam & Leaderboards",
        "description": "Short quiz rounds and branching decision games that keep completion high and retention strong."
      },
      {
        "title": "Audit-Ready Completion Tracking",
        "description": "Clean participation logs and completion records ready for ISO 27001 and customer security audits."
      }
    ],
    "methodologyHeading": "How interactive rollouts work",
    "methodologyDescription": "Quick onboarding, short focused modules, and clear reporting for compliance.",
    "processSteps": [
      {
        "step": "01",
        "title": "Role & Topic Mapping",
        "description": "Group teams by daily risk exposure—finance, developers, managers, and general staff."
      },
      {
        "step": "02",
        "title": "Short Challenge Rollout",
        "description": "Release bite-sized interactive rounds covering phishing, passwords, remote work, and AI safety."
      },
      {
        "step": "03",
        "title": "Decision-Based Practice",
        "description": "Participants complete spot-the-scam rounds and scenario choices with optional team leaderboards."
      },
      {
        "step": "04",
        "title": "Compliance & Progress Report",
        "description": "Export clean completion records and topic scores for leadership and audit requirements."
      }
    ],
    "deliverablesHeading": "What your team walks away with",
    "deliverables": [
      "Short, role-specific training modules tailored for finance, developers, and managers",
      "Interactive spot-the-scam scenarios, quizzes, and team leaderboards",
      "Coverage of phishing, passwords, safe data sharing, remote work, and AI tool use",
      "Audit-ready completion records for compliance frameworks like ISO 27001"
    ],
    "faqs": [
      {
        "id": "iat-1",
        "question": "How is this different from standard annual security awareness videos?",
        "answer": "Instead of one long generic lecture, we use short, role-based challenges, spot-the-scam rounds, and real decision scenarios so staff learn actively and retain what they practice."
      },
      {
        "id": "iat-2",
        "question": "Does everyone get the exact same content?",
        "answer": "No—content is split by role so finance sees invoice fraud, developers see secret leaks, and managers see executive impersonation."
      },
      {
        "id": "iat-3",
        "question": "Do we get completion records for ISO 27001 or customer audits?",
        "answer": "Yes. Every cohort includes clean completion logs and summary reporting ready for compliance and audit verification."
      }
    ],
    "differenceSection": {
      "heading": "How Are We Different from an Automated Scanner or Another Vendor?",
      "intro": "Technical scanners cannot train human judgment, and one-size-fits-all compliance videos are forgotten within days. Our short, role-based challenges let staff practice real decisions that stick.",
      "image": "/training-ai-lab.jpg",
      "imageAlt": "Cross-functional teams completing interactive role-based security challenges",
      "comparisons": [
        {
          "label": "Role-Specific Tracks vs. One Long Generic Course",
          "other": "Legacy training platforms force finance, developers, and managers through the exact same slide deck.",
          "bytesEncrypt": "Finance tackles invoice fraud, developers tackle secret leaks, and managers tackle impersonation scenarios."
        },
        {
          "label": "Decision Challenges vs. Passive Watching",
          "other": "Staff click 'next' through lengthy videos without practicing real-world choices.",
          "bytesEncrypt": "Short spot-the-scam rounds, quizzes, and team leaderboards make security habits stick."
        },
        {
          "label": "Modern AI & Remote Risks Included",
          "other": "Outdated modules ignore how staff actually use AI assistants and cloud sharing today.",
          "bytesEncrypt": "Covers phishing, passwords, safe data sharing, remote work, and safe AI tool use—with audit completion records."
        }
      ]
    },
    "investmentSection": {
      "heading": "What's the Timeline and Investment for True Security?",
      "intro": "We believe in transparency, so you know exactly what to expect.",
      "timeline": "Role mapping, tailored module setup, and initial cohort completion typically run 2–4 weeks, fitting seamlessly around busy engineering and operations schedules.",
      "pricing": "We offer tailored packages, because a growing startup team doesn't have the same seat count or role tracks as a complex enterprise platform.",
      "valueNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
      "pricingModel": "Transparent project or cohort-based quotes. No hidden fees."
    },
    "keywords": [
      "interactive awareness training",
      "security awareness",
      "cyber security services",
      "Bytes Encrypt"
    ],
    "heroImageAlt": "Interactive Awareness Training — Security Awareness by Bytes Encrypt",
    "splitSections": [
      {
        "eyebrow": "Security Awareness",
        "heading": "People learn by deciding, not by sitting through lectures.",
        "description": "Content is split by role so every department sees threats that match its real day: finance practices spotting invoice fraud, developers focus on secret leaks and AI hygiene, and managers handle impersonation attempts—complete with compliance completion records.",
        "highlightNote": "Learning that feels like a game, and sticks like one.",
        "features": [
          "Finance & Operations Track",
          "Developer & Engineering Track",
          "Managers & Executive Track",
          "Safe AI & Data Sharing",
          "Spot-the-Scam & Leaderboards",
          "Audit-Ready Completion Tracking"
        ],
        "featureColumns": 2,
        "image": "/training-secure-coding.jpg",
        "imageAlt": "Interactive Awareness Training operational environment",
        "ctaLabel": "Request Interactive Awareness Training",
        "ctaHref": "#contact"
      },
      {
        "eyebrow": "Deliverables & Outcomes",
        "heading": "What your team walks away with",
        "description": "Bite-sized interactive challenges tailored to what each team actually handles on the job.",
        "highlightNote": "This isn't just a cost; it's an investment that prevents million-dollar breaches, avoids regulatory fines, and helps you close deals faster by proving your security.",
        "features": [
          "Short, role-specific training modules tailored for finance, developers, and managers",
          "Interactive spot-the-scam scenarios, quizzes, and team leaderboards",
          "Coverage of phishing, passwords, safe data sharing, remote work, and AI tool use",
          "Audit-ready completion records for compliance frameworks like ISO 27001"
        ],
        "featureColumns": 1,
        "image": "/training-ai-lab.jpg",
        "imageAlt": "Interactive Awareness Training review and reporting"
      }
    ],
    "advantagesSection": {
      "heading": "Why teams choose Bytes Encrypt for Interactive Awareness Training",
      "intro": "Bite-sized interactive challenges tailored to what each team actually handles on the job.",
      "items": [
        {
          "title": "Finance & Operations Track",
          "description": "Spotting CEO/vendor invoice fraud, urgent bank-detail changes, and payment approval social engineering."
        },
        {
          "title": "Developer & Engineering Track",
          "description": "Preventing leaked API keys in repositories, unsafe dependency habits, and risky code-assistant prompts."
        },
        {
          "title": "Managers & Executive Track",
          "description": "Handling targeted impersonation, travel/remote work security, and urgent approval pressure tactics."
        },
        {
          "title": "Safe AI & Data Sharing",
          "description": "Practical rules for what customer or internal data belongs—and does not belong—in public AI tools."
        }
      ]
    }
  }
};

export const CYBER_SUBROUTE_SLUGS = Object.keys(CYBER_SUBROUTE_DETAILS);
