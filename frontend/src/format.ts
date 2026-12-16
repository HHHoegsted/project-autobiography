import type { EducationRecord, ResumeDate } from "./api/resume";

/** Render a résumé date without inventing precision not present in the API. */
export function formatResumeDate(date: ResumeDate): string {
  if (!date.value || date.precision === "UNKNOWN") {
    return "Date unknown";
  }

  const [year, month, day] = date.value.split("-");
  if (date.precision === "YEAR") {
    return year;
  }
  if (date.precision === "MONTH") {
    return `${year}-${month}`;
  }
  return `${year}-${month}-${day}`;
}

/** Render the public education type without exposing storage codes. */
export function formatEducationCategory(category: string): string {
  return (
    {
      EDUCATION: "Education",
      MODULE: "Module",
      COURSE: "Course",
    }[category] ?? category
  );
}

/** Render an employment period without inventing an end date. */
export function formatEmploymentPeriod(
  startDate: ResumeDate,
  endDate: ResumeDate,
): string {
  const end =
    endDate.value && endDate.precision !== "UNKNOWN"
      ? formatResumeDate(endDate)
      : "Ongoing (end date unknown)";
  return `${formatResumeDate(startDate)} – ${end}`;
}

/** Render an education period only when the API provides period values. */
export function formatEducationPeriod(
  record: Pick<EducationRecord, "date" | "period_start" | "period_end">,
): string | null {
  if (!record.period_start && !record.period_end) {
    return null;
  }

  const formatPeriodValue = (value: string | null): string =>
    value
      ? formatResumeDate({ value, precision: record.date.precision })
      : "Date unknown";

  return `Period: ${formatPeriodValue(record.period_start)} – ${formatPeriodValue(
    record.period_end,
  )}`;
}
