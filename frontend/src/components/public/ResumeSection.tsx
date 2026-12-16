import type { EducationRecord, EmploymentRecord } from "../../api/resume";
import { CareerTimeline } from "./CareerTimeline";
import { EducationList } from "./EducationList";
import { EmploymentTimeline } from "./EmploymentTimeline";

export function ResumeSection({
  status,
  education,
  employment,
}: {
  status: "loading" | "error" | "ready";
  education: EducationRecord[];
  employment: EmploymentRecord[];
}) {
  return (
    <>
      <section aria-labelledby="resume-heading">
        <h2 id="resume-heading" className="sr-only">
          Résumé
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          <section
            id="education"
            aria-labelledby="education-heading"
            className="section-panel scroll-mt-8 rounded-2xl p-6"
          >
            <h3 id="education-heading" className="text-xl font-semibold">
              Education
            </h3>
            {status === "loading" && (
              <p className="mt-3 text-slate-300" role="status">
                Loading education…
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-slate-300" role="status">
                Résumé content is temporarily unavailable.
              </p>
            )}
            {status === "ready" && education.length === 0 && (
              <p className="mt-3 text-slate-300">
                Education records are not published yet.
              </p>
            )}
            {status === "ready" && education.length > 0 && (
              <EducationList records={education} />
            )}
          </section>
          <section
            id="employment"
            aria-labelledby="employment-heading"
            className="section-panel scroll-mt-8 rounded-2xl p-6"
          >
            <h3 id="employment-heading" className="text-xl font-semibold">
              Employment
            </h3>
            {status === "loading" && (
              <p className="mt-3 text-slate-300" role="status">
                Loading employment…
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-slate-300" role="status">
                Résumé content is temporarily unavailable.
              </p>
            )}
            {status === "ready" && employment.length === 0 && (
              <p className="mt-3 text-slate-300">
                Employment records are not published yet.
              </p>
            )}
            {status === "ready" && employment.length > 0 && (
              <EmploymentTimeline records={employment} />
            )}
          </section>
        </div>
      </section>
      {status === "ready" &&
        (education.length > 0 || employment.length > 0) && (
          <section
            aria-labelledby="career-timeline-heading"
            className="section-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Experience path</p>
                <h2
                  id="career-timeline-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight"
                >
                  Career timeline
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[var(--color-muted)]">
                Explore published employment and education milestones in
                chronological order.
              </p>
            </div>
            <CareerTimeline education={education} employment={employment} />
          </section>
        )}
    </>
  );
}
