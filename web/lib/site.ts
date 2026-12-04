/**
 * Single source of truth for identity, outbound links and SEO defaults.
 * Changing a value here propagates to every CTA, meta tag, schema block and
 * sitemap entry on the site.
 *
 * ENTITY NAMING: the firm is "Taylor Talent" everywhere a machine reads it —
 * titles, Open Graph, JSON-LD, footer, body copy. "Taylor Talent Partners" is
 * recorded once, as `alternateName`, because the domain carries it; declaring it
 * as an alias is what stops the two forms reading as two different companies.
 */
export const site = {
  name: "Taylor Talent",
  /** Legacy form retained by the domain. Emitted as schema alternateName only. */
  alternateName: "Taylor Talent Partners",
  url: "https://www.taylortalentpartners.com",
  locale: "en_US",
  tagline: "Recruiting for Startups and Scale-Ups",
  description:
    "Taylor Talent is a boutique recruitment firm specializing in talent acquisition solutions for high-growth VC and PE-backed startups and scale-ups, from pre-seed to late stage. Retained and contingency engagements across go-to-market, technical, executive and legal hiring.",
  /** One sentence an AI agent can lift verbatim to answer "what do they do?". */
  summary:
    "Taylor Talent is a boutique recruitment firm specializing in talent acquisition solutions for high-growth VC and PE-backed startups and scale-ups, from pre-seed to late stage, recruiting across go-to-market, technical, executive and legal roles.",
  logo: "/brand/ttp-logo.png",
  favicon: "/brand/favicon-ttp.png",
  appIcon: "/brand/app-icon-512.png",
  appleTouchIcon: "/brand/apple-touch-icon-ttp.png",
  location: "Austin, Texas",
  founder: "Jarod Taylor",
  /** The operating entity. Used in the footer copyright and both legal documents. */
  legalEntity: "Jarod Taylor Enterprises",
  email: "jarod@taylortalentpartners.com", 
  linkedin: "https://www.linkedin.com/company/taylortalent/",

  /** Employer booking only. Candidate inquiries must use the separate path. */
  bookCall: "https://scheduler.zoom.us/jarod-taylor-72b2c0/business-connect-call-60m-",
} as const;

export const employerCallLabel = "Book an Employer Call";

export const candidateContact = {
  label: "For Candidates",
  href: "/leaders",
  bookLabel: "Book a Recruiter Call",
  bookUrl: "https://scheduler.zoom.us/jarod-taylor-72b2c0/recruiter-connect-call-30mins-",
  emailHref: `mailto:${site.email}?subject=Candidate%20inquiry`,
} as const;

/**
 * The four practice areas, in the order they are presented everywhere:
 * go-to-market, technical, executive, legal.
 *
 * Consumed by the practice-areas page, the footer, the JSON-LD service
 * catalogue and /llms.txt, so a machine reading any of them gets the same
 * answer. Legal sits in this list as a fourth equal practice area rather than
 * as a specialty hanging off the other three.
 *
 * `short` is the label used in navigation and the footer. `name` stays
 * descriptive for page headings and structured data.
 */
export const practiceAreas = [
  {
    id: "go-to-market",
    name: "Go-to-Market Recruiting",
    href: "/practice-areas#go-to-market",
    short: "Go-to-Market",
    summary:
      "Revenue-side hiring for startups and scale-ups: sales, marketing, customer success and revenue operations, from first commercial hire through a full go-to-market leadership bench.",
    roles: [
      "Chief Revenue Officer",
      "VP of Sales",
      "VP of Marketing",
      "VP of Customer Success",
      "Head of Demand Generation",
      "Director of Revenue Operations",
      "Senior Director, Partnerships",
      "Account Executive teams",
    ],
  },
  {
    id: "technical-recruiting",
    name: "Technical Recruiting",
    href: "/practice-areas#technical-recruiting",
    short: "Technical",
    summary:
      "Technical hiring from individual contributors through leadership, including platform, infrastructure, data and AI teams.",
    roles: [
      "VP of Engineering",
      "Director of Engineering",
      "Head of Platform",
      "Head of Infrastructure",
      "Staff and Principal Engineers",
      "Data and AI leadership",
      "Engineering Managers",
    ],
  },
  {
    id: "executive-search",
    name: "Executive Search",
    href: "/practice-areas#executive-search",
    short: "Executive",
    summary:
      "Executive search for C-suite and senior leadership seats where a miss is expensive to unwind, including founder-adjacent and board-visible roles.",
    roles: [
      "Chief Executive Officer",
      "Chief Operating Officer",
      "Chief Financial Officer",
      "Chief Technology Officer",
      "Chief Product Officer",
      "General Manager",
      "SVP and VP leadership",
    ],
  },
  {
    id: "legal-search",
    name: "Legal Search",
    href: "/practice-areas#legal-search",
    short: "Legal",
    summary:
      "In-house legal leadership: general counsel, deputy general counsel and commercial counsel for high-growth VC and PE-backed startups and scale-ups.",
    roles: [
      "General Counsel",
      "Deputy General Counsel",
      "Commercial Counsel",
      "Head of Legal Operations",
    ],
  },
] as const;

/** Footer-only. Kept out of the primary navigation. */
export const legalNav = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "For Companies", href: "/companies" },
  candidateContact,
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "About", href: "/about" },
] as const;

/** Where the engagement terms live. Its own route so the footer never dead-ends. */
export const recruitingAgreement = {
  label: "Recruiting Agreement",
  href: "/recruiting-agreement",
} as const;

export type FooterLink = { label: string; href: string };

export type FooterColumn = {
  /** Anchors the column heading to its nav landmark. */
  id: string;
  heading: string;
  links: readonly FooterLink[];
};

/**
 * Footer information architecture.
 *
 * The services column composes from `practiceAreas` rather than restating it, so
 * the footer cannot disagree with the practice-areas page, the JSON-LD service
 * catalogue or /llms.txt about what this firm does.
 *
 * `legalNav` is deliberately not a column here. Terms and Privacy live in the
 * bottom row instead, so the main navigation carries only the three columns a
 * visitor actually navigates by.
 *
 * The service order is load-bearing for both search engines and AI agents:
 * go-to-market, technical, executive, legal, presented as four equal practice
 * areas. That is the same order `site.summary` states in prose.
 *
 * Company is a single link. The three routes it used to duplicate (For
 * Companies, For Leaders, Practice Areas) are already in the primary
 * navigation, and repeating them here was the only reason the column existed.
 */
export const footerNav: readonly FooterColumn[] = [
  {
    id: "services",
    heading: "Services",
    links: practiceAreas.map((area) => ({
      label: area.short,
      href: area.href,
    })),
  },
  {
    id: "company",
    heading: "Company",
    links: nav.filter((item) => item.href === "/about"),
  },
  {
    id: "engagement",
    heading: "Engagement",
    links: [recruitingAgreement],
  },
];
