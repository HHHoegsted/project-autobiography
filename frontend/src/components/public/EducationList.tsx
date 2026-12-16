import type { EducationRecord } from "../../api/resume";
import {
  formatEducationCategory,
  formatEducationPeriod,
  formatResumeDate,
} from "../../format";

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

export function EducationList({ records }: { records: EducationRecord[] }) {
  return (
    <ul className="mt-4 space-y-5">
      {groupEducationRecords(records).map((group) => (
        <li key={group.label ?? group.records[0].id}>
          {group.label && (
            <h4 className="font-semibold text-cyan-200">{group.label}</h4>
          )}
          <ul
            className={
              group.label
                ? "mt-2 space-y-4 border-l border-slate-700 pl-4"
                : "space-y-4"
            }
          >
            {group.records.map((record) => (
              <li key={record.id}>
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
        </li>
      ))}
    </ul>
  );
}
