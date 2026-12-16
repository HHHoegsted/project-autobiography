import type { EmploymentRecord } from "../../api/resume";
import { formatEmploymentPeriod } from "../../format";
import { EvidenceList } from "./EvidenceList";

function renderEvidence(value: string | null): string[] {
  return (value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function EmploymentTimeline({
  records,
}: {
  records: EmploymentRecord[];
}) {
  return (
    <ol
      aria-label="Employment timeline"
      className="relative mt-4 space-y-5 border-l border-slate-700 pl-5 sm:pl-6"
    >
      {records.map((record) => {
        const responsibilities = renderEvidence(record.responsibilities_en);
        const achievements = renderEvidence(record.achievements_en);
        const title = record.title ?? "Role not specified";

        return (
          <li
            className="relative scroll-mt-8"
            id={`employment-${record.id}`}
            key={record.id}
          >
            <span
              aria-hidden="true"
              className="absolute -left-[1.4rem] top-2 h-3 w-3 rounded-full border-2 border-slate-950 bg-cyan-300 sm:-left-[1.65rem]"
            />
            <details className="group rounded-xl border border-slate-800 bg-slate-950/40 p-4">
              <summary className="cursor-pointer list-none rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">{title}</span>
                  <span className="text-sm text-cyan-300 group-open:hidden">
                    View details
                  </span>
                  <span className="hidden text-sm text-cyan-300 group-open:inline">
                    Hide details
                  </span>
                </span>
                <span className="mt-1 block text-sm text-slate-400">
                  {record.organisation ?? "Organisation not specified"} ·{" "}
                  {formatEmploymentPeriod(record.start_date, record.end_date)}
                </span>
              </summary>
              <div className="mt-4 space-y-4 border-t border-slate-800 pt-4">
                <EvidenceList
                  heading="Responsibilities"
                  items={responsibilities}
                />
                <EvidenceList heading="Achievements" items={achievements} />
                {responsibilities.length === 0 && achievements.length === 0 && (
                  <p className="text-sm text-slate-400">
                    No additional details are published for this role.
                  </p>
                )}
                <a
                  className="inline-block text-sm text-cyan-300 underline decoration-cyan-700 underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                  href={`#employment-${record.id}`}
                >
                  Link to this entry
                </a>
              </div>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
