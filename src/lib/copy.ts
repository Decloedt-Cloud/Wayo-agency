import type { Locale } from "@/lib/locale";
import type { PageContent } from "@/lib/queries";

export type CopySection = { title: string; paragraphs: string[] };

export type Ui = {
  skip: string;
  navLabel: string;
  langLabel: string;
  nav: { home: string; constat: string; method: string; offers: string; faq: string; book: string; footer: string };
  book: string;
  bookArrow: string;
  seeOffers: string;
  hero1: string;
  hero2: string;
  heroIntro: string;
  heroKeyword: string;
  statementKicker: string;
  statement: string;
  statementEmphasis: string;
  auditKicker: string;
  auditTitleA: string;
  auditTitleB: string;
  auditBody: string;
  auditNote: string;
  auditOpen: string;
  auditFixed: string;
  auditFinal: string;
  severity: Record<"critique" | "eleve" | "moyen", string>;
  canvas: [string, string, string];
  methodKicker: string;
  scrollHint: string;
  scopeKicker: string;
  scopeTitleA: string;
  scopeTitleB: string;
  scopeQuote: string;
  offersKicker: string;
  offersTitleA: string;
  offersTitleB: string;
  price: string;
  delay: string;
  onRequest: string;
  flagshipKicker: string;
  flagshipCta: string;
  faqKicker: string;
  faqTitleA: string;
  faqTitleB: string;
  contactTitleA: string;
  contactTitleB: string;
  call: string;
  callBody: string;
  bookSlot: string;
  form: {
    name: string;
    email: string;
    offer: string;
    stack: string;
    message: string;
    consent: string;
    send: string;
    sending: string;
    success: string;
    tooMany: string;
    failed: string;
    offers: Record<"audit" | "rescue" | "hardening" | "maintenance" | "production-ready" | "unknown", string>;
  };
  rail: { stacks: string; pause: string; resume: string; editor: string; tech: string; vps: string };
  footerLegal: string;
  footerPrivacy: string;
  footerPages: string;
  footerContact: string;
  socialLabel: string;
  themeLight: string;
  themeDark: string;
  themeLabel: string;
  legalTitle: string;
  legalEmpty: string;
  legalSections: CopySection[];
  privacyTitle: string;
  privacySections: CopySection[];
  privacyContact: string;
  privacyContactEmpty: string;
  privacyOwner: string;
  siteTitle: string;
  siteDescription: string;
  notFoundTitle: string;
  notFound: string;
  backHome: string;
};

type OfferCopy = { shortDescription: string; description: string; includes: string[] };
type Catalog = {
  offers: Record<"audit" | "rescue" | "hardening" | "maintenance" | "production-ready", OfferCopy>;
  faq: { question: string; answer: string }[];
  steps: { label: string; body: string }[];
  domains: { name: string; detail: string }[];
  audit: string[];
};

const en: Ui = {
  skip: "Skip to content",
  navLabel: "Main navigation",
  langLabel: "Language",
  nav: { home: "Home", constat: "Problem", method: "Method", offers: "Offers", faq: "FAQ", book: "Book", footer: "Footer" },
  book: "Book an audit",
  bookArrow: "Book an audit →",
  seeOffers: "See the offers",
  hero1: "Your app exists.",
  hero2: "Let's make it solid.",
  heroIntro: "Cursor, Lovable, or Bolt handed you an application. Wayo Agency runs a vibe code audit, fixes the critical risks, and prepares the production launch, without rewriting it.",
  heroKeyword: "Audit, repair, and production launch of AI-generated code",
  statementKicker: "The problem",
  statement: "Vibe coding can launch a product in a few days. But when the bugs arrive, security becomes a worry, and nobody understands the code anymore, someone has to take back control. That is exactly our work.",
  statementEmphasis: "take back control.",
  auditKicker: "The audit",
  auditTitleA: "AI-generated",
  auditTitleB: "code audit.",
  auditBody: "Exposed keys, open routes, fragile payments, no tests: we read your code, rank the risks by severity, and fix the critical ones first.",
  auditNote: "Sample report. Yours is based on your own code.",
  auditOpen: "OPEN",
  auditFixed: "FIXED ✓",
  auditFinal: "✓ 0 critical risks left, ready for production",
  severity: { critique: "CRITICAL", eleve: "HIGH", moyen: "MEDIUM" },
  canvas: ["exposed API key", "open admin route", "unverified webhook"],
  methodKicker: "Method, from prototype to production",
  scrollHint: "Scroll",
  scopeKicker: "Scope",
  scopeTitleA: "Secure",
  scopeTitleB: "your application.",
  scopeQuote: "“I managed to build the product, but I no longer know how to maintain it.” We take over what happens next.",
  offersKicker: "Offers",
  offersTitleA: "Production",
  offersTitleB: "without a rewrite.",
  price: "Price",
  delay: "Timeline",
  onRequest: "On request",
  flagshipKicker: "Full offer",
  flagshipCta: "Go to production →",
  faqKicker: "FAQ",
  faqTitleA: "Before you",
  faqTitleB: "write to us.",
  contactTitleA: "Shall we",
  contactTitleB: "talk?",
  call: "Call",
  callBody: "30 minutes on a video call to spot the critical risks.",
  bookSlot: "Book a slot →",
  form: {
    name: "Name",
    email: "Email",
    offer: "Offer",
    stack: "Tool / stack",
    message: "Your problem",
    consent: "I agree that my data will be used to reply to me",
    send: "Send →",
    sending: "Sending…",
    success: "Thank you. We will reply within 48 business hours.",
    tooMany: "Too many messages. Try again in an hour.",
    failed: "Sending failed. Try again.",
    offers: { audit: "Audit", rescue: "Rescue", hardening: "Hardening", maintenance: "Maintenance", "production-ready": "Production Ready", unknown: "I don't know" },
  },
  rail: { stacks: "Stacks", pause: "Pause", resume: "Resume", editor: "Editor", tech: "Stack", vps: "VPS" },
  footerLegal: "Legal notice",
  footerPrivacy: "Privacy",
  footerPages: "Pages",
  footerContact: "Contact",
  socialLabel: "Social",
  themeLight: "Light",
  themeDark: "Dark",
  themeLabel: "Theme",
  legalTitle: "Legal notice",
  legalEmpty: "Registered name, address, and registration number: not published yet.",
  legalSections: [
    { title: "Publisher", paragraphs: ["Wayo Agency publishes this site. It presents the audit, repair, and production launch of applications generated by artificial intelligence, without rewriting them."] },
    { title: "Contact", paragraphs: ["To write to Wayo Agency, use the address shown on this page or the form on the home page. A reply is sent within 48 business hours."] },
    { title: "Intellectual property", paragraphs: ["The texts, the Wayo Agency name, and the graphic elements of the site are reserved. Unauthorized reproduction is not allowed. The names of the tools mentioned remain the property of their publishers."] },
    { title: "Links", paragraphs: ["The site links to LinkedIn, Instagram, Facebook, and to booking on TidyCal. Those services apply their own terms. Wayo Agency is not responsible for their content."] },
    { title: "Liability", paragraphs: ["The texts describe a way of working. They are not a commitment to a result until an agreement is made. When a price or a timeline is shown as “On request”, it is set after the project is reviewed."] },
    { title: "Applicable law", paragraphs: ["The site is governed by French law. Personal data is described on the Privacy page."] },
  ],
  privacyTitle: "Privacy",
  privacySections: [
    { title: "Owner", paragraphs: ["Wayo Agency is responsible for the data collected on this site."] },
    { title: "Data collected", paragraphs: ["The form stores the name, email, chosen offer, tool or stack, message, consent, and, when present, the campaign parameters.", "The IP address is not stored. It is turned into a SHA-256 fingerprint with a secret salt. That fingerprint is used only to count submissions: five messages per hour. The counter is removed at the end of that hour."] },
    { title: "Purpose", paragraphs: ["This data is used to read the request, reply to it, and limit automated submissions. The form asks for consent. The submission limit protects the site."] },
    { title: "Email", paragraphs: ["The message is sent to Wayo Agency's mailbox. An acknowledgement is sent to the visitor. If the email fails, the message stays recorded."] },
    { title: "Cookies", paragraphs: ["One cookie is set for visitors: theme, which keeps light or dark mode. It lasts one year. No advertising cookie is set. A session cookie exists only for the admin area, which is not open to visitors."] },
    { title: "Retention and recipients", paragraphs: ["Messages are kept for as long as it takes to handle the request and the follow-up. They are read by Wayo Agency and pass through its email provider. Booking opens on TidyCal, which applies its own rules."] },
    { title: "Your rights", paragraphs: ["You can ask for access, correction, deletion, restriction, or objection, and you can contact the CNIL. Write to the contact address shown on this page."] },
  ],
  privacyContact: "Contact",
  privacyContactEmpty: "The contact address has not been provided yet.",
  privacyOwner: "Owner",
  siteTitle: "Vibe code audit and AI-generated app repair | Wayo",
  siteDescription: "Cursor, Lovable or Bolt app buggy or worrying? Wayo Agency runs a vibe code audit, secures it, and takes it to production without a rewrite.",
  notFoundTitle: "This page does not exist.",
  notFound: "The address you opened does not match a page.",
  backHome: "Back to the home page",
};

const catalogs: Record<Locale, Catalog> = {
  en: {
    offers: {
      audit: { shortDescription: "Code, security, architecture, performance.", description: "Vibe code audit of an AI-generated application: security, architecture, performance, and technical debt, with a prioritized report.", includes: ["duplicates and unused dependencies", "secrets, auth, permissions", "prioritized report and roadmap"] },
      rescue: { shortDescription: "Repair what is broken or can no longer be deployed.", description: "Fix a buggy AI-generated application: 500 errors, broken forms, and a deploy that no longer starts.", includes: ["bugs, 500 errors, broken forms", "problems after an update", "return to a stable state"] },
      hardening: { shortDescription: "Tests, monitoring, CI/CD, production.", description: "Production readiness review: automated tests, CI/CD, Sentry monitoring, and the move to production.", includes: ["unit, integration, and E2E tests", "Sentry, logs, alerts", "CI/CD, staging, rollback"] },
      maintenance: { shortDescription: "Bugs, updates, small changes.", description: "Monthly maintenance for an AI-built SaaS: bug fixes, dependency updates, and small changes.", includes: ["fixes", "dependency updates", "small changes"] },
      "production-ready": { shortDescription: "From an AI-generated prototype to production.", description: "From a Lovable prototype to production: audit, tests, CI/CD, monitoring, and a maintenance plan, without a rewrite.", includes: [] },
    },
    faq: [
      { question: "Do I have to rewrite my application?", answer: "No. The goal is to keep what exists: we reorganize the architecture gradually and add tests before changing the critical parts." },
      { question: "Which tools and stacks do you take on?", answer: "Projects built with Cursor, Lovable, Bolt, or Claude Code, with Supabase, Firebase, Stripe, Next.js, Java, Spring Boot, Flutter, React Native, and hosting on Hostinger, Netlify, AWS, or a VPS." },
      { question: "What does the audit include?", answer: "An analysis of the code, security, architecture, performance, and technical debt, with a prioritized report and an action plan." },
      { question: "And after production?", answer: "With Vibe Code Maintenance: bug fixes, dependency updates, and small changes, every month." },
      { question: "Is a Lovable application secure?", answer: "Not by default. A Lovable app can expose an API key, leave a route open, or widen data access. The audit reads your code and ranks those risks." },
      { question: "How much does a code audit cost?", answer: "On request. The amount depends on the size of the code and the risks found. No price is shown before we have seen the project." },
      { question: "What is the difference between an audit and maintenance?", answer: "An audit is one pass: read the code, rank the risks, propose a plan. Maintenance is the monthly follow-up: bugs, dependencies, and small changes." },
      { question: "How can I tell if my AI-generated code is dangerous?", answer: "Frequent signs are an API key in the frontend, an open admin route, an unverified Stripe webhook, or database access that is too broad. The audit checks this on your code." },
    ],
    steps: [
      { label: "Audit", body: "Reading the code, the architecture, and the dependencies. Finding the technical debt and what already works." },
      { label: "Security", body: "Secrets, authentication, permissions, public endpoints, input validation, and rate limiting." },
      { label: "Tests", body: "Unit, integration, and E2E tests on the signup → payment → dashboard path." },
      { label: "Optimization", body: "Bundle, repeated queries, images, cache, database, and Core Web Vitals." },
      { label: "CI/CD", body: "Automated deployment, staging and production environments, environment variables, rollback." },
      { label: "Monitoring", body: "Sentry, server logs, alerts, and tracking of frontend and backend errors." },
      { label: "Documentation", body: "A clean README, architecture, deployment procedure, backup, and recovery." },
      { label: "Maintenance plan", body: "Fixes, dependency updates, and small changes over time." },
    ],
    domains: [
      { name: "Bugs & maintenance", detail: "500 errors, broken screens, forms, mobile crashes" },
      { name: "AI-generated code", detail: "duplicates, huge files, inconsistent logic, unused dependencies" },
      { name: "Security", detail: "API keys, auth, permissions, public endpoints, validation, rate limiting" },
      { name: "Performance", detail: "bundle, repeated queries, images, cache, Core Web Vitals" },
      { name: "Refactoring", detail: "reorganize without breaking what exists, tests before critical parts" },
      { name: "Database", detail: "migrations, relations, indexes, slow queries, backups" },
      { name: "Authentication", detail: "Google, Apple, email, password reset, sessions, roles, tokens" },
      { name: "Payments", detail: "Stripe, subscriptions, webhooks, invoices, synchronization" },
      { name: "Deployment", detail: "Hostinger, Netlify, AWS, VPS, Docker, staging, rollback" },
      { name: "Tests", detail: "unit, integration, E2E" },
      { name: "Monitoring", detail: "Sentry, logs, alerts" },
      { name: "SEO", detail: "metadata, sitemap, canonical, SSR, non-indexable pages" },
      { name: "Mobile", detail: "Flutter, React Native, Expo, stores" },
      { name: "Migration", detail: "from Lovable or Bolt to a maintainable repository" },
      { name: "Dependencies", detail: "React, Next.js, Flutter, Node, vulnerable packages" },
      { name: "Features", detail: "admin, notifications, PDF/CSV export, emails, analytics, i18n" },
      { name: "Documentation", detail: "README, architecture, environment variables, deployment" },
      { name: "Project takeover", detail: "understand abandoned code, set a roadmap" },
    ],
    audit: [
      "API key present in the code sent to the browser",
      "Administration route reachable without authentication",
      "Stripe webhook not verified: subscriptions out of sync",
      "No request limit on sign-in",
      "Code not split up, images not optimized, repeated queries",
      "No tests on the signup → payment → dashboard path",
    ],
  }
};

const offerTitles: Record<Locale, Record<string, string>> = {
  en: {
    audit: "Vibe code audit for AI-generated apps | Wayo",
    rescue: "Fix a buggy AI-generated application | Wayo",
    hardening: "Production readiness, CI/CD, and tests | Wayo",
    maintenance: "Monthly maintenance for an AI-built SaaS | Wayo",
    "production-ready": "Lovable to production, without a rewrite | Wayo",
  },
};

export function offerPageTitle(locale: Locale, slug: string, fallback: string): string {
  return offerTitles[locale][slug] ?? fallback;
}

export function getUi(_locale: Locale): Ui {
  return en;
}

export function localizeContent(content: PageContent, locale: Locale): PageContent {
  const catalog = catalogs[locale];
  return {
    ...content,
    offers: content.offers.map((offer) => {
      const extra = catalog.offers[offer.slug as keyof Catalog["offers"]];
      return extra ? { ...offer, ...extra } : offer;
    }),
    flagship: catalog.offers[content.flagship.slug as keyof Catalog["offers"]]
      ? { ...content.flagship, ...catalog.offers[content.flagship.slug as keyof Catalog["offers"]] }
      : content.flagship,
    faq: content.faq.map((item, index) => ({ ...item, ...(catalog.faq[index] ?? {}) })),
    steps: content.steps.map((item, index) => ({ ...item, ...(catalog.steps[index] ?? {}) })),
    domains: content.domains.map((item, index) => ({ ...item, ...(catalog.domains[index] ?? {}) })),
    auditRows: content.auditRows.map((item, index) => ({ ...item, text: catalog.audit[index] ?? item.text })),
  };
}

export function visitorThanks(_locale: Locale): { subject: string; text: string } {
  return { subject: "Wayo Agency — message received", text: "Thank you. We will reply within 48 business hours.\n\nWayo Agency" };
}
