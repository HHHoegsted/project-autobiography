import { useState } from "react";
import type { AdminEducation } from "../../api/admin";

interface EducationEditorProps {
  records: AdminEducation[];
  savingIndex: number | null;
  onChange(index: number, changes: Partial<AdminEducation>): void;
  onSave(index: number): void;
  onRemove(index: number): void;
  onAdd: () => void;
}

export function EducationEditor({
  records,
  savingIndex,
  onChange,
  onSave,
  onRemove,
  onAdd,
}: EducationEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <fieldset
      id="admin-education"
      className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <legend className="px-2 text-xl font-semibold">Education</legend>
      {records.length === 0 && (
        <p className="text-slate-300">No education records have been added.</p>
      )}
      {records.map((record, index) =>
        editingIndex === index ? (
          <div
            className="space-y-4 rounded-xl border border-slate-800 p-4"
            key={record.id ?? index}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="font-medium">Title</span>
                <input
                  aria-label={`Education ${index + 1} title`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.title}
                  onChange={(event) =>
                    onChange(index, { title: event.target.value })
                  }
                />
              </label>
              <label className="block space-y-2">
                <span className="font-medium">Category</span>
                <select
                  aria-label={`Education ${index + 1} category`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.category}
                  onChange={(event) =>
                    onChange(index, {
                      category: event.target
                        .value as AdminEducation["category"],
                    })
                  }
                >
                  <option value="EDUCATION">Education</option>
                  <option value="MODULE">Module</option>
                  <option value="COURSE">Course</option>
                </select>
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["description_da", "Description (Danish)"],
                  ["description_en", "Description (English)"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <textarea
                    aria-label={`Education ${index + 1} ${label}`}
                    className="min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                    value={record[field] ?? ""}
                    onChange={(event) =>
                      onChange(index, {
                        [field]: event.target.value || null,
                      })
                    }
                  />
                </label>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="font-medium">Group label</span>
                <input
                  aria-label={`Education ${index + 1} group label`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.group_label ?? ""}
                  onChange={(event) =>
                    onChange(index, {
                      group_label: event.target.value || null,
                    })
                  }
                />
              </label>
              <label className="block space-y-2">
                <span className="font-medium">Date</span>
                <input
                  aria-label={`Education ${index + 1} date`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  type="date"
                  value={record.date_value ?? ""}
                  onChange={(event) =>
                    onChange(index, {
                      date_value: event.target.value || null,
                    })
                  }
                />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="font-medium">Date precision</span>
                <select
                  aria-label={`Education ${index + 1} date precision`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.date_precision}
                  onChange={(event) =>
                    onChange(index, {
                      date_precision: event.target
                        .value as AdminEducation["date_precision"],
                    })
                  }
                >
                  <option value="UNKNOWN">Unknown</option>
                  <option value="DAY">Day</option>
                  <option value="MONTH">Month</option>
                  <option value="YEAR">Year</option>
                </select>
              </label>
              <label className="block space-y-2">
                <span className="font-medium">Publication</span>
                <select
                  aria-label={`Education ${index + 1} publication`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.publication_status}
                  onChange={(event) =>
                    onChange(index, {
                      publication_status: event.target.value as
                        "DRAFT" | "PUBLISHED",
                    })
                  }
                >
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                </select>
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {(
                [
                  ["period_start", "Period start"],
                  ["period_end", "Period end"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <input
                    aria-label={`Education ${index + 1} ${label}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                    type="date"
                    value={record[field] ?? ""}
                    onChange={(event) =>
                      onChange(index, {
                        [field]: event.target.value || null,
                      })
                    }
                  />
                </label>
              ))}
              <label className="block space-y-2">
                <span className="font-medium">Display order</span>
                <input
                  aria-label={`Education ${index + 1} display order`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  min="0"
                  type="number"
                  value={record.display_order}
                  onChange={(event) =>
                    onChange(index, {
                      display_order: Number(event.target.value),
                    })
                  }
                />
              </label>
            </div>
            <label className="block space-y-2">
              <span className="font-medium">Source reference</span>
              <input
                aria-label={`Education ${index + 1} source reference`}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                value={record.source_document_reference ?? ""}
                onChange={(event) =>
                  onChange(index, {
                    source_document_reference: event.target.value,
                  })
                }
              />
            </label>
            <div className="flex flex-wrap gap-3">
              <button
                className="rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50"
                disabled={savingIndex === index}
                onClick={() => {
                  onSave(index);
                  setEditingIndex(null);
                }}
                type="button"
              >
                {savingIndex === index ? "Saving…" : "Save education"}
              </button>
              <button
                className="rounded-lg border border-rose-800 px-4 py-2 text-rose-300"
                onClick={() => {
                  if (globalThis.confirm("Remove this education record?")) {
                    onRemove(index);
                    setEditingIndex(null);
                  }
                }}
                type="button"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <article
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 p-4"
            key={record.id ?? index}
          >
            <div>
              <h3 className="font-semibold">{record.title}</h3>
              <p className="text-sm text-slate-400">
                {record.category} · {record.publication_status}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                className="rounded-lg border border-slate-700 px-3 py-2"
                onClick={() => setEditingIndex(index)}
                type="button"
              >
                Edit
              </button>
              <button
                className="rounded-lg border border-rose-800 px-3 py-2 text-rose-300"
                onClick={() => {
                  if (globalThis.confirm("Remove this education record?")) {
                    onRemove(index);
                  }
                }}
                type="button"
              >
                Remove
              </button>
            </div>
          </article>
        ),
      )}
      <button
        className="rounded-lg border border-slate-700 px-4 py-2"
        onClick={() => {
          onAdd();
          setEditingIndex(records.length);
        }}
        type="button"
      >
        Add education
      </button>
    </fieldset>
  );
}
