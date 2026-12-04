"use client";

import { Check } from "lucide-react";
import { finale } from "@/lib/copy";
import { candidateContact, site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Eyebrow, DisplayHead } from "@/components/ui/kit";
import { Reveal } from "@/components/motion/reveal";
import { SchedulerArtifact } from "@/components/artifacts/scheduler";

/**
 * The close.
 *
 * Employers can book inline or directly in Zoom. Candidates have a separate
 * contact path and never see the employer scheduler in this section.
 */
export function Finale({
  eyebrow = finale.eyebrow,
  title = finale.title,
  lede = finale.lede,
  cta,
  bullets = finale.bullets,
  audience = "employers",
}: {
  eyebrow?: string;
  title?: string;
  lede?: string;
  cta?: string;
  bullets?: readonly string[];
  audience?: "employers" | "candidates";
} = {}) {
  const employer = audience === "employers";

  return (
    <section id="book" className="relative scroll-mt-24 py-section">
      <div className="shell">
        <div className="card grain relative overflow-hidden">
          {/* Single restrained wash, kept inside the card */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-accent-indigo/[0.12] blur-[100px]"
          />

          <div className={employer
            ? "relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14 lg:p-14"
            : "relative p-6 sm:p-10 lg:p-14"}>
            <div>
              <Reveal blur={false}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>

              <DisplayHead size="md" className="mt-4 max-w-[22ch]">
                {title}
              </DisplayHead>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-prose text-[1.0625rem] leading-relaxed text-muted">
                  {lede}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <ul className="mt-7 space-y-2.5">
                  {bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-[0.9375rem] text-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.1875rem] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ok/15 text-ok"
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button
                    href={employer ? site.bookCall : candidateContact.bookUrl}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {cta ?? (employer ? finale.cta : candidateContact.bookLabel)}
                  </Button>
                  <Button
                    href={employer ? `mailto:${site.email}` : candidateContact.emailHref}
                    variant="ghost"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {employer ? "Or email directly" : "Email Jarod instead"}
                  </Button>
                </div>
                {employer && (
                  <p className="mt-4 text-sm text-muted">
                    Hiring for your team? Book here. Exploring your next role?{" "}
                    <a href={candidateContact.href} className="text-ink underline underline-offset-4">
                      Start on the candidate page.
                    </a>
                  </p>
                )}
              </Reveal>
            </div>

            {employer && (
              <Reveal delay={0.16} dir="up">
                <SchedulerArtifact />
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
