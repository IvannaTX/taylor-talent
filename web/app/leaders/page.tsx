import type { Metadata } from "next";
import { candidateContact, lawFirmRoleList, site } from "@/lib/site";
import { leaderBeats } from "@/lib/copy";
import { PageHero } from "@/components/site/page-hero";
import { BeatRun } from "@/components/beats/run";
import { leaderArtifacts } from "@/components/artifacts/leader";
import { ConfidentialArtifact } from "@/components/artifacts/leader";
import { Finale } from "@/components/site/finale";
import { ExecutiveNetwork } from "@/components/home/ExecutiveNetwork";
import { Rule, Section } from "@/components/ui/kit";
import { breadcrumbSchema, jsonLdProps } from "@/lib/schema";

export const metadata: Metadata = {
  title: candidateContact.label,
  description:
    "Confidential recruiting conversations for senior leaders, individual contributors and attorneys exploring their next role. You approve every introduction.",
  alternates: { canonical: "/leaders" },
  openGraph: {
    title: `${candidateContact.label} | ${site.name}`,
    description:
      "Confidential recruiting for senior leaders, individual contributors and law-firm attorneys.",
    url: "/leaders",
  },
};

const careerPaths = [
  {
    title: "Senior Leaders",
    description:
      "If you’re considering a leadership move, start the relationship before the right opportunity comes up. Talk with Jarod about the team, scope, and company stage that would make a move worth it.",
    examples: "C-suite, VP, and director roles",
  },
  {
    title: "Individual Contributors (ICs)",
    description:
      "You don’t have to manage a team to take on bigger work. If you want to stay hands-on, talk with Jarod about the problems you want to solve and the ownership you’re looking for.",
    examples: "Staff and principal engineering, account executive roles",
  },
  {
    title: "Attorneys",
    description:
      "Considering a move to another law firm? Talk with Jarod about the practice you want to build, the matters you want to work on, and what would make the move worthwhile.",
    examples: lawFirmRoleList,
  },
] as const;

export default function LeadersPage() {
  return (
    <>
      <PageHero
        eyebrow={candidateContact.label}
        title="The best time for this conversation is before you need it."
        lede="Whether you lead a team, work hands-on as an individual contributor, or practice law, start with a confidential conversation about what you want next. Nothing is shared without your approval."
        primary={{
          label: candidateContact.bookLabel,
          href: candidateContact.bookUrl,
        }}
        secondary={{ label: "How it works", href: "#relationship" }}
        aside={<ConfidentialArtifact />}
      />

      <Section className="pt-10 sm:pt-14">
        <h2 className="display text-display-sm text-ink">Who we work with</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {careerPaths.map(({ title, description, examples }) => (
            <article key={title} className="card flex min-w-0 flex-col p-6 sm:last:col-span-2 lg:p-8 lg:last:col-span-1">
              <h3 className="display text-display-xs text-ink">{title}</h3>
              <p className="mt-4 max-w-prose flex-1 text-base leading-relaxed text-muted">
                {description}
              </p>
              <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                <span className="font-medium text-ink">Example roles:</span>{" "}
                {examples}
              </p>
            </article>
          ))}
        </div>
      </Section>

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
          className="border-t border-line pt-16 sm:pt-20"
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
        eyebrow="Confidential from the start"
        title="A confidential conversation, on your terms."
        lede="Book 30 minutes on Zoom with Jarod to talk about your next move. No résumé blast and no automatic introduction."
        bullets={["Nothing shared without approval", "Only relevant opportunities", "A direct line to Jarod"]}
      />

      <script {...jsonLdProps(breadcrumbSchema(candidateContact.label, candidateContact.href))} />
    </>
  );
}
