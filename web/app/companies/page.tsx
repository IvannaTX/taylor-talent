import type { Metadata } from "next";
import Link from "next/link";
import { employerCallLabel, hiringManagers, lawFirmSearch, site } from "@/lib/site";
import { companyBeats } from "@/lib/copy";
import { PageHero } from "@/components/site/page-hero";
import { BeatRun } from "@/components/beats/run";
import { companyArtifacts } from "@/components/artifacts/company";
import { SearchConsole } from "@/components/artifacts/console";
import { Finale } from "@/components/site/finale";
import { CustomerStories } from "@/components/home/CustomerStories";
import { EngagementModels } from "@/components/site/engagement";
import { Rule } from "@/components/ui/kit";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${hiringManagers.label}: How a Search Runs`,
  description:
    "Recruiting for high-growth VC and PE-backed startups and scale-ups, plus Associate, Senior Associate and Partner searches for law firms.",
  alternates: { canonical: hiringManagers.href },
  openGraph: {
    title: `${hiringManagers.label} | ${site.name}`,
    description:
      "How a search runs: calibration, market map, shortlist, evaluation and close. Retained and contingency engagements.",
    url: hiringManagers.href,
  },
};

export default function CompaniesPage() {
  return (
    <>
      <PageHero
        eyebrow={hiringManagers.label}
        title="The seat is open. The clock is already running."
        lede="Recruiting for high-growth VC and PE-backed startups and scale-ups across go-to-market, technical, executive and legal hiring. You get the whole market, a calibrated shortlist, and a team that stays in the room through the offer."
        primary={{ label: employerCallLabel, href: site.bookCall }}
        secondary={{ label: "Practice areas", href: "/practice-areas" }}
      />

      <div className="shell min-w-0">
        <SearchConsole />
      </div>

      <div className="shell pt-10 sm:pt-14">
        <section aria-labelledby="law-firm-hiring" className="card grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 id="law-firm-hiring" className="display text-display-xs text-ink">
              Attorney recruiting for law firms
            </h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
              Tell us which practice group you’re hiring for, the experience you need, and what you want the attorney to take on.{" "}
              <Link href={lawFirmSearch.href} className="font-medium text-ink underline decoration-faint underline-offset-4 hover:decoration-accent-indigo">
                Explore legal search
              </Link>
              .
            </p>
          </div>
          <ul aria-label="Law firm attorney roles" className="flex flex-wrap gap-2">
            {lawFirmSearch.roles.map((role) => (
              <li key={role} className="rounded-pill border border-line bg-raised px-4 py-2 text-sm text-ink">
                {role}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Who the search runs for, immediately before how it runs. The CTA in
          here points at #search, which is the section directly below. */}
      <div className="shell pt-section">
        <CustomerStories className="mt-0" />
      </div>

      <div className="pt-section">
        <BeatRun
          id="search"
          label="How a search runs"
          beats={companyBeats}
          artifacts={companyArtifacts}
          align="right"
        />
      </div>

      <div className="shell">
        <Rule />
      </div>

      <EngagementModels />

      <Finale
        eyebrow="Discuss the mandate"
        title="Bring the role before the search starts."
        lede="Pressure-test the scope, compensation and market before committing to a process."
        bullets={["A realistic market read", "A calibrated search scope", "A clear path from intake to offer"]}
      />

      <script {...jsonLdProps(breadcrumbSchema(hiringManagers.label, hiringManagers.href))} />
    </>
  );
}
