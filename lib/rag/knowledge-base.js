/**
 * Production RAG Knowledge Base for Murugesh Aravind
 * 
 * Strict Schema:
 * Every chunk is an atomic, self-contained unit of truth with:
 * - `contextHeader`: Injected into the retrieval context to eliminate context amnesia.
 * - `verifiedMetrics`: Explicit ground-truth numbers to prevent metric hallucination.
 * - `keywords`: Domain-specific tokens for sparse BM25 lexical matching.
 * - `sourceUrl`: Direct UI anchor link for transparent source inspection.
 */

/**
 * @typedef {Object} RagChunk
 * @property {string} id Unique identifier for the chunk
 * @property {"case_study"|"experience"|"skills"|"education"|"genai_learning"|"awards_certs"|"about"|"contact_policy"} category
 * @property {string} title Human-readable title
 * @property {string} contextHeader Context anchor prepended to content during retrieval
 * @property {string} content Core factual text
 * @property {string[]} verifiedMetrics Immutable numbers verified by code & portfolio
 * @property {string[]} keywords Exact tokens for BM25 keyword matching
 * @property {string} sourceUrl UI section anchor link
 */

import { certifications } from "../../app/data/certifications.js";
import { awards } from "../../app/data/awards.js";

/**
 * Dynamically builds the certifications & recognition RAG chunk directly from app/data.
 * Guarantees zero data drift: when a certification or award is added or updated in
 * app/data/certifications.js or app/data/awards.js, the RAG knowledge base automatically
 * synchronizes without manual duplication.
 */
function createCertsChunk() {
  const certsByIssuer = new Map();
  for (const cert of certifications) {
    if (!certsByIssuer.has(cert.issuer)) {
      certsByIssuer.set(cert.issuer, []);
    }
    const expiry = cert.expiryDate ? `, expires ${cert.expiryDate}` : "";
    certsByIssuer.get(cert.issuer).push(`${cert.name} (${cert.issuedDate}${expiry})`);
  }

  const issuerSummaries = Array.from(certsByIssuer.entries())
    .map(([issuer, certList], idx) => `(${idx + 1}) ${issuer}: ${certList.join("; ")}`)
    .join(". ");

  const awardSummaries = awards
    .map((award) => `${award.issuer} '${award.name}' (${award.year})`)
    .join(", ");

  const content = `Holds formal industry certifications: ${issuerSummaries}. Awards include: ${awardSummaries}.`;

  const verifiedMetrics = [
    ...certifications.filter((c) => c.featured).map((c) => `${c.name} (${c.issuer})`),
    `${awards.length} Formal Corporate Delivery Awards`
  ];

  const skillKeywords = Array.from(new Set(certifications.flatMap((c) => c.skills)));
  const issuerKeywords = Array.from(new Set(certifications.map((c) => c.issuer)));
  const keywords = Array.from(new Set([
    "Certifications", "Credly", "Awards",
    ...issuerKeywords,
    ...certifications.map((c) => c.name),
    ...skillKeywords,
    ...awards.map((a) => a.name)
  ]));

  return {
    id: "certs-credentials-registry",
    category: "awards_certs",
    title: "Professional Certifications & Industry Recognition",
    contextHeader: "[Credentials & Certifications | Verified on Credly / Issuers]",
    content,
    verifiedMetrics,
    keywords,
    sourceUrl: "/credentials"
  };
}

/** @type {RagChunk[]} */
export const knowledgeChunks = [
  // ─── 1. PRODUCTION CASE STUDIES (Work Section) ──────────────────────
  {
    id: "work-oao-banking",
    category: "case_study",
    title: "Open Account Online (OAO) - Retail Banking Onboarding",
    contextHeader: "[Cognizant | Aug 2022 – Present | Role: Software Engineer | Domain: Retail Banking]",
    content: "Builds and maintains customer onboarding frontend features for a major retail bank in React and TypeScript, as he has since August 2022. Implements PII data-masking, secure rendering, and Role-Based Access Control (RBAC) as part of individual feature delivery for banking compliance. Contributed to a 25% improvement in page load times and Core Web Vitals through lazy loading, memoization, React Hooks, and Redux Toolkit state management. Writes Jest and React Testing Library tests that help covered areas reach 85%+ code coverage. Uses Claude Code effectively in his individual delivery workflow for planning, implementation, debugging, and tests, reviewing its output before it reaches the codebase.",
    verifiedMetrics: [
      "25% Core Web Vitals and page load improvement",
      "85%+ code test coverage",
      "Thousands of daily customer onboardings"
    ],
    keywords: [
      "Open Account Online", "OAO", "Cognizant", "Retail Banking", "React", "TypeScript",
      "Redux Toolkit", "PII masking", "RBAC", "Core Web Vitals", "Jest", "React Testing Library",
      "Claude Code", "AI-assisted delivery", "Software Engineer", "individual delivery", "banking platform experience", "measurable results", "automated testing", "React experience", "measurable frontend delivery"
    ],
    sourceUrl: "#work"
  },
  {
    id: "work-redhat-migration",
    category: "case_study",
    title: "Red Hat Process Automation Manager - Angular to React Migration",
    contextHeader: "[Infosys | Jun 2020 – Apr 2022 | Role: Senior Associate Consultant (Frontend Engineering) | Domain: Enterprise Workflow Platform]",
    content: "Contributed to the Angular-to-React platform migration for the Red Hat Process Automation Manager workflow platform serving 50,000+ active enterprise users, helping rework the SPA for scalability and maintainability. Reduced application load times by 40% and raised Lighthouse performance scores by 20 points using Webpack bundle optimization, tree-shaking, code-splitting, and lazy loading. Daily Active Users grew 15% within six months after release. Designed a reusable component library adopted across 6 product teams. Implemented WCAG 2.1 AA accessibility improvements, including ARIA landmarks, semantic HTML, and keyboard navigation.",
    verifiedMetrics: [
      "50,000+ active enterprise users served",
      "40% reduction in application load times",
      "20-point increase in Lighthouse score",
      "15% increase in Daily Active Users (DAU)",
      "6 product teams adopted reusable component library"
    ],
    keywords: [
      "Infosys", "Red Hat", "Angular to React", "Migration", "SPA", "50,000 users",
      "40% load time reduction", "Lighthouse", "Webpack", "Bundle optimization", "Tree-shaking",
      "WCAG 2.1 AA", "Accessibility", "ARIA", "legacy enterprise UI", "modernise", "modernize", "measurable frontend delivery", "React experience"
    ],
    sourceUrl: "#work"
  },

  // ─── 2. CAREER HISTORY & TENURE (Experience Section) ─────────────────
  {
    id: "exp-cognizant-software-engineer",
    category: "experience",
    title: "Cognizant - Software Engineer",
    contextHeader: "[Career History | Cognizant Technology Solutions | Aug 2022 – Present | Bengaluru, India (Hybrid)]",
    content: "Works as a Software Engineer at Cognizant, a title recently changed from Senior Associate - Projects. Focuses on individual frontend delivery for the OAO retail banking platform, including security-critical implementation such as PII masking and RBAC, performance work, and automated tests. Recognised with Cognizant's 'Doing The Right Thing' award in 2025 for delivery quality.",
    verifiedMetrics: ["Aug 2022 to Present (Current Role)", "85%+ coverage in covered areas"],
    keywords: ["Cognizant", "Software Engineer", "Frontend Developer", "User Interface Engineer", "Doing The Right Thing Award", "Bengaluru", "current role", "present job", "where does he work", "current employer", "evidence", "measurable frontend delivery", "individual delivery"],
    sourceUrl: "#experience"
  },
  {
    id: "exp-infosys-consultant",
    category: "experience",
    title: "Infosys - Senior Associate Consultant",
    contextHeader: "[Career History | Infosys Limited | Jun 2020 – Apr 2022 | Bengaluru, India (Remote)]",
    content: "Served as Senior Associate Consultant focusing on frontend development, enterprise UI modernization, and accessibility. Contributed to the Angular-to-React migration of Red Hat Process Automation Manager, designed component libraries adopted by 6 teams, and earned the Infosys Insta Award in 2021.",
    verifiedMetrics: ["Jun 2020 to Apr 2022", "6 product teams adopted library", "Insta Award 2021"],
    keywords: ["Infosys", "Senior Associate Consultant", "Insta Award", "Red Hat", "Component Library"],
    sourceUrl: "#experience"
  },
  {
    id: "exp-amazecodes-engineer",
    category: "experience",
    title: "Amazecodes Solutions - Software Engineer (Frontend)",
    contextHeader: "[Career History | Amazecodes Solutions Pvt. Ltd | Jun 2018 – Mar 2020 | Bengaluru, India (On-site)]",
    content: "Built responsive React UIs for enterprise SaaS platforms, including an HR workflow platform and a financial solution for Wipro (Project Quantum) using component-driven architecture and SCSS modules. Developed cross-browser compatible React component libraries for Chrome, Firefox, Safari, and Edge that reduced UI defects by 30% and shortened feature delivery cycles. Managed application state using Redux and integrated REST APIs.",
    verifiedMetrics: ["Jun 2018 to Mar 2020", "30% reduction in UI defects"],
    keywords: ["Amazecodes Solutions", "Software Engineer", "Wipro", "Project Quantum", "Redux", "SCSS modules", "Cross-browser"],
    sourceUrl: "#experience"
  },
  {
    id: "exp-nokia-telecom",
    category: "experience",
    title: "Nokia Networks / Altran - Configuration Management Engineer",
    contextHeader: "[Career History | Altran Technologies / Nokia Networks | Dec 2014 – May 2018 | Chennai & Bengaluru, India]",
    content: "Configured and optimized telecom infrastructure for Tier-1 telecom operators including Vodafone and Turk Telekom, adhering to stringent 99.999% uptime and reliability requirements. Cultivated a root-cause and failure-first engineering mindset where configuration blast radiuses are measured in millions of subscribers. Also gained initial web experience as a Digital Vendor Marketing Publisher for Target, developing e-commerce page layouts in Web Commerce Sphere.",
    verifiedMetrics: ["Dec 2014 to May 2018 (3.5 years in telecom infrastructure)", "Tier-1 carriers Vodafone & Turk Telekom"],
    keywords: ["Nokia Networks", "Altran", "Vodafone", "Turk Telekom", "Target", "Configuration Management", "High Availability", "previous job", "before software", "job before software development", "telecom background", "career before development"],
    sourceUrl: "#experience"
  },

  // ─── 3. GENAI & AGENTIC ARCHITECTURE (AI Section & Lab) ─────────────
  {
    id: "genai-craft-architecture",
    category: "genai_learning",
    title: "Generative AI & Agent Development Capabilities",
    contextHeader: "[AI Engineering & Exploration | Practical Implementation & Certification Path]",
    content: "Hands-on engineering exploration across GenAI patterns, none of it run against live traffic: (1) Agent Orchestration: Designed multi-agent workflows using Google's Agent Development Kit (ADK) as part of official Google Cloud certification. (2) LLM-Driven Product Logic: Explored replacing rigid business-rule engines with batched LLM-generated recommendations using the Anthropic Claude API, incorporating human-in-the-loop confirmation and strict inference cost budgeting. (3) Context Engineering: Implemented structured prompt and chunking pipelines that minimize hallucination and enforce output schemas. (4) Inbox Janitor: Defensive Gmail-cleaning lab agent using TypeScript, LangChain, and Gemini, with deletion off by default and validated classifications. (5) AI-Assisted Delivery: Uses Claude Code in his individual frontend delivery workflow to explore code, plan implementations, draft changes, and support debugging and tests, reviewing its output before accepting it; earned Runner-Up honors at the Cognizant OpenAI Codex Hackathon (2026).",
    verifiedMetrics: [
      "Certified Partner Specialist - Gemini Enterprise Agent Development (Google Cloud)",
      "Runner-Up - Cognizant OpenAI Codex Hackathon 2026"
    ],
    keywords: [
      "Agent Development Kit", "ADK", "Google Cloud", "Gemini", "Anthropic Claude API",
      "Context Engineering", "Multi-Agent Orchestration", "Claude Code", "AI-assisted delivery",
      "Prompt Engineering", "Inbox Janitor", "LangChain", "OpenAI Codex Hackathon", "AI experience", "production experience", "learning", "live traffic", "not production"
    ],
    sourceUrl: "#genai"
  },
  {
    id: "project-smartleave-ai",
    category: "genai_learning",
    title: "SmartLeave AI - Workforce Leave Analytics",
    contextHeader: "[Frontend-Led Lab Project | React 19, TypeScript, Zustand, Recharts, supporting Express API]",
    content: "Frontend-led lab project for event-based leave impact analytics in Indian organizations. Evaluates regional holiday calendars, commute disruptions, and team dependencies to replace blanket holiday policies with data-driven workforce planning recommendations. Murugesh led the React 19 and TypeScript frontend, using Zustand and Recharts, with a supporting Express API. Backend and Node.js work is supporting rather than a core strength.",
    verifiedMetrics: ["React 19 frontend", "Frontend-led lab project"],
    keywords: ["SmartLeave AI", "SmartLeave", "leave analytics", "React 19", "Zustand", "Recharts", "Workforce Analytics", "TypeScript", "frontend-led lab", "Express API"],
    sourceUrl: "/lab"
  },

  // ─── 4. CORE SKILLS & TECHNICAL TAXONOMY ─────────────────────────────
  {
    id: "skills-core-stack",
    category: "skills",
    title: "Frontend Engineering Core Stack",
    contextHeader: "[Technical Skills & Engineering Competencies | 8+ Years Experience]",
    content: "Expertise spans: (1) Core Frontend: JavaScript (ES6+), TypeScript, React 19, Next.js 16, HTML5, CSS3, Tailwind CSS v4, SCSS modules. (2) Performance: Single-Page Applications (SPA), Core Web Vitals optimization, code-splitting, tree-shaking, lazy loading, Webpack and PostCSS bundle optimization. (3) State Management: Redux Toolkit, Zustand, Context API. (4) Testing & Quality: Jest, React Testing Library, Playwright, and Vitest, contributing tests that help covered areas reach 85%+ coverage. (5) Accessibility: WCAG 2.1 AA, ARIA landmarks, semantic HTML, keyboard navigation. (6) AI-Assisted Delivery: Claude Code in his individual workflow; GenAI projects are lab and certification work, with LangChain used only in the Inbox Janitor lab project. (7) Cloud & DevOps: AWS (Lambda, API Gateway, DynamoDB, Cognito, Amplify), CI/CD pipelines, Git, GitHub Actions, Jenkins.",
    verifiedMetrics: ["8+ years professional experience", "85%+ coverage in covered areas"],
    keywords: [
      "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Claude Code",
      "Redux Toolkit", "Zustand", "Playwright", "Vitest", "Jest", "WCAG 2.1 AA", "AWS Lambda",
      "CI/CD", "Webpack", "Performance Optimization", "automated testing", "React experience", "core frontend stack", "evidence", "Software Engineer", "Frontend Developer"
    ],
    sourceUrl: "#skills"
  },

  // ─── 5. FORMAL EDUCATION & BACKGROUND ────────────────────────────────
  {
    id: "edu-btech-it",
    category: "education",
    title: "Bachelor of Technology in Information Technology (B.Tech IT)",
    contextHeader: "[Formal Education | K.S. Rangasamy College of Technology | Aug 2010 – Jun 2014]",
    content: "Earned a Bachelor of Technology (B.Tech) in Information Technology from K.S. Rangasamy College of Technology (Anna University affiliate), Tamil Nadu, India, graduating in June 2014 with a CGPA of 7.19/10. Formal coursework established strong foundations in algorithms, data structures, operating systems, computer networking, and software engineering principles.",
    verifiedMetrics: ["B.Tech IT (2010 – 2014)", "CGPA: 7.19 / 10"],
    keywords: ["Education", "B.Tech", "Information Technology", "K.S. Rangasamy College of Technology", "Anna University", "Degree", "College"],
    sourceUrl: "#about"
  },

  // ─── 6. CERTIFICATIONS & RECOGNITION (Dynamically derived from app/data) ────
  createCertsChunk(),

  // ─── 7. ENGINEERING PHILOSOPHY & MINDSET ─────────────────────────────
  {
    id: "about-philosophy",
    category: "about",
    title: "Engineering Mindset: High-Availability & Failure-First Design",
    contextHeader: "[Engineering Mindset & Professional Philosophy | Murugesh Aravind]",
    content: "Originating in high-reliability telecom infrastructure at Nokia Networks—where misconfigurations directly impacted telecom subscribers—shaped an engineering philosophy centred on resilience: design for failure, always maintain an automated rollback path, and never ship code you cannot verify with a test. Believes frontend engineering is product engineering rather than superficial UI styling. Seeks Software Engineer, Frontend Developer, or User Interface Engineer roles in Bengaluru (on-site or hybrid) where performance, accessibility, and security are treated as primary product criteria.",
    verifiedMetrics: ["8+ years engineering tenure"],
    keywords: ["Philosophy", "Mindset", "Telecom origin", "Design for failure", "Rollback path", "Frontend Development"],
    sourceUrl: "#about"
  },

  // ─── 8. CONTACT & ROUTING POLICY (AGENTS.md Compliance) ─────────────
  {
    id: "policy-contact-channels",
    category: "contact_policy",
    title: "Official Contact Channels & Interview Inquiries",
    contextHeader: "[Contact Policy & Candidate Availability | Bengaluru, India (On-site/Hybrid)]",
    content: "Murugesh is open to Software Engineer, Frontend Developer, and User Interface Engineer roles (on-site or hybrid in Bengaluru, India). In strict compliance with privacy standards and anti-scraping guidelines (AGENTS.md), direct contact is managed through his LinkedIn profile (https://linkedin.com/in/murugesh-aravind-0ab64847) and the interactive contact form on this portfolio. Recruiters and engineering managers are invited to reach out directly via LinkedIn or submit an inquiry through the site form to schedule a discussion.",
    verifiedMetrics: ["Location: Bengaluru, India", "Open to on-site/hybrid Software Engineer, Frontend Developer, and User Interface Engineer roles"],
    keywords: ["Contact", "Hire", "Interview", "Email", "Phone", "LinkedIn", "Location", "Bengaluru", "On-site", "Hybrid", "Availability"],
    sourceUrl: "#contact"
  }
];
