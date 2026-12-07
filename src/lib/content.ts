export const statementText =
  "Vibe coding can launch a product in a few days. But when the bugs arrive, security becomes a worry, and nobody understands the code anymore, someone has to take back control. That is exactly our work.";

export type SeedOffer = {
  slug: "audit" | "rescue" | "hardening" | "maintenance" | "production-ready";
  position: number;
  name: string;
  shortLabel: string;
  shortDescription: string;
  description: string;
  includes: string[];
  isFlagship: boolean;
};

export const seedOffers: SeedOffer[] = [
  {
    slug: "audit",
    position: 1,
    name: "Vibe Code Audit",
    shortLabel: "Audit",
    shortDescription: "Code, security, architecture, performance.",
    description:
      "Vibe code audit of an AI-generated application: security, architecture, performance, and technical debt, with a prioritized report.",
    includes: [
      "duplicates and unused dependencies",
      "secrets, auth, permissions",
      "prioritized report and roadmap",
    ],
    isFlagship: false,
  },
  {
    slug: "rescue",
    position: 2,
    name: "Vibe Code Rescue",
    shortLabel: "Rescue",
    shortDescription: "Repair what is broken or can no longer be deployed.",
    description: "Fix a buggy AI-generated application: 500 errors, broken forms, and a deploy that no longer starts.",
    includes: [
      "bugs, 500 errors, broken forms",
      "problems after an update",
      "return to a stable state",
    ],
    isFlagship: false,
  },
  {
    slug: "hardening",
    position: 3,
    name: "Vibe Code Hardening",
    shortLabel: "Hardening",
    shortDescription: "Tests, monitoring, CI/CD, production.",
    description: "Production readiness review: automated tests, CI/CD, Sentry monitoring, and the move to production.",
    includes: [
      "unit, integration, and E2E tests",
      "Sentry, logs, alerts",
      "CI/CD, staging, rollback",
    ],
    isFlagship: false,
  },
  {
    slug: "maintenance",
    position: 4,
    name: "Vibe Code Maintenance",
    shortLabel: "Maintenance",
    shortDescription: "Bugs, updates, small changes.",
    description: "Monthly maintenance for an AI-built SaaS: bug fixes, dependency updates, and small changes.",
    includes: ["fixes", "dependency updates", "small changes"],
    isFlagship: false,
  },
  {
    slug: "production-ready",
    position: 5,
    name: "Vibe Code",
    shortLabel: "Production Ready",
    shortDescription: "From an AI-generated prototype to production.",
    description:
      "From a Lovable prototype to production: audit, tests, CI/CD, monitoring, and a maintenance plan, without a rewrite.",
    includes: [],
    isFlagship: true,
  },
];

export const seedFaq = [
  {
    position: 1,
    question: "Do I have to rewrite my application?",
    answer:
      "No. The goal is to keep what exists: we reorganize the architecture gradually and add tests before changing the critical parts.",
  },
  {
    position: 2,
    question: "Which tools and stacks do you take on?",
    answer:
      "Projects built with Cursor, Lovable, Bolt, or Claude Code, with Supabase, Firebase, Stripe, Next.js, Java, Spring Boot, Flutter, React Native, and hosting on Hostinger, Netlify, AWS, or a VPS.",
  },
  {
    position: 3,
    question: "What does the audit include?",
    answer:
      "An analysis of the code, security, architecture, performance, and technical debt, with a prioritized report and an action plan.",
  },
  {
    position: 4,
    question: "And after production?",
    answer:
      "With Vibe Code Maintenance: bug fixes, dependency updates, and small changes, every month.",
  },
  {
    position: 5,
    question: "Is a Lovable application secure?",
    answer:
      "Not by default. A Lovable app can expose an API key, leave a route open, or widen data access. The audit reads your code and ranks those risks.",
  },
  {
    position: 6,
    question: "How much does a code audit cost?",
    answer:
      "On request. The amount depends on the size of the code and the risks found. No price is shown before we have seen the project.",
  },
  {
    position: 7,
    question: "What is the difference between an audit and maintenance?",
    answer:
      "An audit is one pass: read the code, rank the risks, propose a plan. Maintenance is the monthly follow-up: bugs, dependencies, and small changes.",
  },
  {
    position: 8,
    question: "How can I tell if my AI-generated code is dangerous?",
    answer:
      "Frequent signs are an API key in the frontend, an open admin route, an unverified Stripe webhook, or database access that is too broad. The audit checks this on your code.",
  },
];

export const seedSteps = [
  {
    position: 1,
    label: "Audit",
    body: "Reading the code, the architecture, and the dependencies. Finding the technical debt and what already works.",
  },
  {
    position: 2,
    label: "Security",
    body: "Secrets, authentication, permissions, public endpoints, input validation, and rate limiting.",
  },
  {
    position: 3,
    label: "Tests",
    body: "Unit, integration, and E2E tests on the signup → payment → dashboard path.",
  },
  {
    position: 4,
    label: "Optimization",
    body: "Bundle, repeated queries, images, cache, database, and Core Web Vitals.",
  },
  {
    position: 5,
    label: "CI/CD",
    body: "Automated deployment, staging and production environments, environment variables, rollback.",
  },
  {
    position: 6,
    label: "Monitoring",
    body: "Sentry, server logs, alerts, and tracking of frontend and backend errors.",
  },
  {
    position: 7,
    label: "Documentation",
    body: "A clean README, architecture, deployment procedure, backup, and recovery.",
  },
  {
    position: 8,
    label: "Maintenance plan",
    body: "Fixes, dependency updates, and small changes over time.",
  },
];

export const seedDomains = [
  { position: 1, name: "Bugs & maintenance", detail: "500 errors, broken screens, forms, mobile crashes" },
  { position: 2, name: "AI-generated code", detail: "duplicates, huge files, inconsistent logic, unused dependencies" },
  { position: 3, name: "Security", detail: "API keys, auth, permissions, public endpoints, validation, rate limiting" },
  { position: 4, name: "Performance", detail: "bundle, repeated queries, images, cache, Core Web Vitals" },
  { position: 5, name: "Refactoring", detail: "reorganize without breaking what exists, tests before critical parts" },
  { position: 6, name: "Database", detail: "migrations, relations, indexes, slow queries, backups" },
  { position: 7, name: "Authentication", detail: "Google, Apple, email, password reset, sessions, roles, tokens" },
  { position: 8, name: "Payments", detail: "Stripe, subscriptions, webhooks, invoices, synchronization" },
  { position: 9, name: "Deployment", detail: "Hostinger, Netlify, AWS, VPS, Docker, staging, rollback" },
  { position: 10, name: "Tests", detail: "unit, integration, E2E" },
  { position: 11, name: "Monitoring", detail: "Sentry, logs, alerts" },
  { position: 12, name: "SEO", detail: "metadata, sitemap, canonical, SSR, non-indexable pages" },
  { position: 13, name: "Mobile", detail: "Flutter, React Native, Expo, stores" },
  { position: 14, name: "Migration", detail: "from Lovable or Bolt to a maintainable repository" },
  { position: 15, name: "Dependencies", detail: "React, Next.js, Flutter, Node, vulnerable packages" },
  { position: 16, name: "Features", detail: "admin, notifications, PDF/CSV export, emails, analytics, i18n" },
  { position: 17, name: "Documentation", detail: "README, architecture, environment variables, deployment" },
  { position: 18, name: "Project takeover", detail: "understand abandoned code, set a roadmap" },
];

export const seedAuditRows = [
  { position: 1, severity: "critique", text: "API key present in the code sent to the browser" },
  { position: 2, severity: "critique", text: "Administration route reachable without authentication" },
  { position: 3, severity: "eleve", text: "Stripe webhook not verified: subscriptions out of sync" },
  { position: 4, severity: "eleve", text: "No request limit on sign-in" },
  { position: 5, severity: "moyen", text: "Code not split up, images not optimized, repeated queries" },
  { position: 6, severity: "moyen", text: "No tests on the signup → payment → dashboard path" },
] as const;

export const heroIntro =
  "Cursor, Lovable, or Bolt handed you an application. Wayo Agency runs a vibe code audit, fixes the critical risks, and prepares the production launch, without rewriting it.";

export const siteTitle = "Vibe code audit and AI-generated app repair | Wayo";

export const siteDescription =
  "Cursor, Lovable or Bolt app buggy or worrying? Wayo Agency runs a vibe code audit, secures it, and takes it to production without a rewrite.";
