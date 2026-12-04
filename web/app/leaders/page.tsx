import type { Metadata } from "next";
import { candidateContact, site } from "@/lib/site";
import { leaderBeats } from "@/lib/copy";
import { PageHero } from "@/components/site/page-hero";
import { BeatRun } from "@/components/beats/run";
import { leaderArtifacts } from "@/components/artifacts/leader";
import { ConfidentialArtifact } from "@/components/artifacts/leader";
import { Finale } from "@/components/site/finale";
import { ExecutiveNetwork } from "@/components/home/ExecutiveNetwork";
import { Rule } from "@/components/ui/kit";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";

export const metadata: Metadata = {
  title: candidateContact.label,
  description:
    "A confidential, standing relationship for senior leaders across GTM, product, engineering, customer success, G&A and legal. Nothing is shared without your approval, and no mandate reaches you unless it fits.",
  alternates: { canonical: "/leaders" },
  openGraph: {
    title: `${candidateContact.label} | ${site.name}`,
    description:
      "A confidential, standing relationship for senior leaders. You approve every introduction.",
    url: "/leaders",
  },
};

export default function LeadersPage() {
  return (
    <>
      <PageHero
        eyebrow={candidateContact.label}
        title="The best time for this conversation is before you need it."
        lede="Senior moves rarely come from a job search. They come from a relationship that already existed when the right mandate appeared. This is that line: private, low-frequency, and entirely on your terms."
        primary={{
          label: "Email Jarod",
          href: candidateContact.emailHref,
        }}
        secondary={{ label: "How it works", href: "#relationship" }}
        aside={<ConfidentialArtifact />}
      />

      {/* The same carousel the homepage runs, reading the same roster — the
          company-facing version frames it as reach into a senior network; here
          it answers the question a candidate actually has, which is whether
          their seat is one Taylor Talent recruits for at all. */}
      <div className="shell">
        <ExecutiveNetwork
          eyebrow="Your next move"
          title="Your experience belongs in the right room."
          lede="Taylor Talent works with startup and scale-up teams hiring across go-to-market, technical, operational, and executive roles."
          ariaLabel="Roles Taylor Talent recruits for"
          className="mt-section border-t border-line pt-16 sm:pt-20"
        />
      </div>

      <div className="pt-section">
        <BeatRun
          id="relationship"
          label="How the relationship works"
          beats={leaderBeats}
          artifacts={leaderArtifacts}
          align="left"
        />
      </div>

      <div className="shell">
        <Rule />
      </div>

      <Finale
        audience="candidates"
        eyebrow="Start privately"
        title="A confidential conversation, on your terms."
        lede="No résumé blast and no automatic introduction. Start with the move you want to make, even if the timing is not now."
        bullets={["Nothing shared without approval", "Only relevant senior mandates", "A direct line to Jarod"]}
        cta="Email Jarod"
      />

      <script {...jsonLdProps(breadcrumbSchema(candidateContact.label, candidateContact.href))} />
    </>
  );
}
