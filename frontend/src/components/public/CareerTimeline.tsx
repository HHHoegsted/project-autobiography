import type {
  EducationRecord,
  EmploymentRecord,
  ResumeDate,
} from "../../api/resume";
import {
  formatEducationCategory,
  formatEducationPeriod,
  formatEmploymentPeriod,
  formatResumeDate,
} from "../../format";
import { EvidenceList } from "./EvidenceList";

function renderEvidence(value: string | null): string[] {
  return (value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function groupEducationRecords(
  records: EducationRecord[],
): Array<{ label: string | null; records: EducationRecord[] }> {
  const groups = new Map<
    string,
    { label: string | null; records: EducationRecord[] }
  >();
  records.forEach((record) => {
    const key = record.group_label ?? `record:${record.id}`;
    const group = groups.get(key);
    if (group) {
      group.records.push(record);
    } else {
      groups.set(key, { label: record.group_label, records: [record] });
    }
  });
  return [...groups.values()];
}

function compareTimelineDates(left: ResumeDate, right: ResumeDate): number {
  return (left.value ?? "9999-99-99").localeCompare(
    right.value ?? "9999-99-99",
  );
}

type CareerTimelineEvent =
  | {
      kind: "employment";
      id: string;
      date: ResumeDate;
      record: EmploymentRecord;
    }
  | {
      kind: "education";
      id: string;
      date: ResumeDate;
      records: EducationRecord[];
    };

function buildCareerTimeline(
  education: EducationRecord[],
  employment: EmploymentRecord[],
): CareerTimelineEvent[] {
  const educationEvents = groupEducationRecords(education).map((group) => {
    const records = [...group.records].sort(
      (left, right) =>
        compareTimelineDates(left.date, right.date) ||
        left.display_order - right.display_order ||
        left.id.localeCompare(right.id),
    );
    const firstRecord = records[0];

    return {
      kind: "education" as const,
      id: group.label
        ? `education-group-${firstRecord.id}`
        : `education-${firstRecord.id}`,
      date: firstRecord.date,
      records,
    };
  });
  const employmentEvents = employment.map((record) => ({
    kind: "employment" as const,
    id: `employment-${record.id}`,
    date: record.start_date,
    record,
  }));

  return [...educationEvents, ...employmentEvents].sort(
    (left, right) =>
      compareTimelineDates(left.date, right.date) ||
      left.id.localeCompare(right.id),
  );
}

/** Render published education and employment as one accessible journey. */
export function CareerTimeline({
  education,
  employment,
}: {
  education: EducationRecord[];
  employment: EmploymentRecord[];
}) {
  const events = buildCareerTimeline(education, employment);

  return (
    <ol
      aria-label="Career timeline"
      className="experience-path mt-8 space-y-5 pl-6 sm:pl-8"
    >
      {events.map((event) => (
        <li
          className="experience-milestone relative scroll-mt-8"
          id={event.id}
          key={event.id}
        >
          <details className="experience-card group rounded-xl p-4 sm:p-5">
            <summary className="cursor-pointer list-none rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              <span className="flex flex-wrap items-baseline justify-between gap-2">
                <span>
                  <span className="eyebrow mr-3">
                    {event.kind === "employment" ? "Employment" : "Education"}
                  </span>
                  <span className="font-medium text-[var(--color-copy)]">
                    {event.kind === "employment"
                      ? (event.record.title ?? "Role not specified")
                      : (event.records[0].group_label ??
                        event.records[0].title)}
                  </span>
                </span>
                <span className="text-sm text-[var(--color-cyan)] group-open:hidden">
                  View details
                </span>
                <span className="hidden text-sm text-[var(--color-cyan)] group-open:inline">
                  Hide details
                </span>
              </span>
              <span className="mt-2 block text-sm text-[var(--color-muted)]">
                {event.kind === "employment"
                  ? `${event.record.organisation ?? "Organisation not specified"} · ${formatEmploymentPeriod(event.record.start_date, event.record.end_date)}`
                  : `${event.records[0].group_label ? "Education" : formatEducationCategory(event.records[0].category)} · ${formatResumeDate(event.date)}`}
              </span>
            </summary>
            <div className="mt-4 space-y-4 border-t border-[var(--color-line)] pt-4">
              {event.kind === "employment" ? (
                <>
                  <EvidenceList
                    heading="Responsibilities"
                    items={renderEvidence(event.record.responsibilities_en)}
                  />
                  <EvidenceList
                    heading="Achievements"
                    items={renderEvidence(event.record.achievements_en)}
                  />
                </>
              ) : (
                <ul className="space-y-3">
                  {event.records.map((record) => (
                    <li
                      className="scroll-mt-8"
                      id={`education-${record.id}`}
                      key={record.id}
                    >
                      <p className="font-medium">{record.title}</p>
                      <p className="text-sm text-slate-400">
                        {formatEducationCategory(record.category)} ·{" "}
                        {formatResumeDate(record.date)}
                      </p>
                      {formatEducationPeriod(record) && (
                        <p className="text-sm text-slate-400">
                          {formatEducationPeriod(record)}
                        </p>
                      )}
                      {record.description_en && (
                        <p className="mt-2 whitespace-pre-line text-slate-300">
                          {record.description_en}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {event.kind === "employment" &&
                renderEvidence(event.record.responsibilities_en).length === 0 &&
                renderEvidence(event.record.achievements_en).length === 0 && (
                  <p className="text-sm text-slate-400">
                    No additional details are published for this role.
                  </p>
                )}
              <a
                className="inline-block text-sm text-cyan-300 underline decoration-cyan-700 underline-offset-4 hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                href={`#${event.id}`}
              >
                Link to this milestone
              </a>
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
