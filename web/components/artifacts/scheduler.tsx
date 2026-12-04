import { site } from "@/lib/site";

/** The direct booking button beside this frame also works if it is blocked. */
export function SchedulerArtifact() {
  return (
    <div className="artifact min-w-0 overflow-hidden">
      <iframe
        src={`${site.bookCall}?embed=true`}
        title="Zoom Scheduler: Business Connect Call for Employers"
        loading="lazy"
        className="block h-[700px] w-full border-0"
      />
    </div>
  );
}
