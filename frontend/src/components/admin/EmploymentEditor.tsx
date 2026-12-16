import { useState } from "react";
import type { AdminEmployment } from "../../api/admin";

interface EmploymentEditorProps {
  records: AdminEmployment[];
  savingIndex: number | null;
  onChange(index: number, changes: Partial<AdminEmployment>): void;
  onSave(index: number): void;
  onRemove(index: number): void;
  onAdd: () => void;
}

export function EmploymentEditor({
  records,
  savingIndex,
  onChange,
  onSave,
  onRemove,
  onAdd,
}: EmploymentEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <fieldset
      id="admin-employment"
      className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <legend className="px-2 text-xl font-semibold">Employment history</legend>
      {records.length === 0 && (
        <p className="text-slate-300">No employment records have been added.</p>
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
                  aria-label={`Employment ${index + 1} title`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.title}
                  onChange={(event) =>
                    onChange(index, { title: event.target.value })
                  }
                />
              </label>
              <label className="block space-y-2">
                <span className="font-medium">Organisation</span>
                <input
                  aria-label={`Employment ${index + 1} organisation`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.organisation ?? ""}
                  onChange={(event) =>
                    onChange(index, { organisation: event.target.value })
                  }
                />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["start_date", "Start date"],
                  ["end_date", "End date"],
                  ["seniority_date", "Seniority date"],
                  ["probation_end_date", "Probation end date"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <input
                    aria-label={`Employment ${index + 1} ${label}`}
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
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["start_date_precision", "Start precision"],
                  ["end_date_precision", "End precision"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <select
                    aria-label={`Employment ${index + 1} ${label}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                    value={record[field]}
                    onChange={(event) =>
                      onChange(index, {
                        [field]: event.target.value as
                          "DAY" | "MONTH" | "YEAR" | "UNKNOWN",
                      })
                    }
                  >
                    <option value="UNKNOWN">Unknown</option>
                    <option value="DAY">Day</option>
                    <option value="MONTH">Month</option>
                    <option value="YEAR">Year</option>
                  </select>
                </label>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["responsibilities_en", "Responsibilities (English)"],
                  ["responsibilities_da", "Responsibilities (Danish)"],
                  ["achievements_en", "Achievements (English)"],
                  ["achievements_da", "Achievements (Danish)"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <textarea
                    aria-label={`Employment ${index + 1} ${label}`}
                    className="min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                    placeholder="One item per line"
                    value={record[field] ?? ""}
                    onChange={(event) =>
                      onChange(index, {
                        [field]: event.target.value,
                      })
                    }
                  />
                </label>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-2">
                <span className="font-medium">Display order</span>
                <input
                  aria-label={`Employment ${index + 1} display order`}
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
              <label className="block space-y-2">
                <span className="font-medium">Publication</span>
                <select
                  aria-label={`Employment ${index + 1} publication`}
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
              <label className="block space-y-2">
                <span className="font-medium">Source reference</span>
                <input
                  aria-label={`Employment ${index + 1} source reference`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.source_document_reference ?? ""}
                  onChange={(event) =>
                    onChange(index, {
                      source_document_reference: event.target.value,
                    })
                  }
                />
              </label>
            </div>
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
                {savingIndex === index ? "Saving…" : "Save employment"}
              </button>
              <button
                className="rounded-lg border border-rose-800 px-4 py-2 text-rose-300"
                onClick={() => {
                  if (globalThis.confirm("Remove this employment record?")) {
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
              <h3 className="font-semibold">
                {record.title || "Untitled employment"}
              </h3>
              <p className="text-sm text-slate-400">
                {record.organisation || "Organisation not set"} ·{" "}
                {record.publication_status}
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
                  if (globalThis.confirm("Remove this employment record?")) {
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
        Add employment
      </button>
    </fieldset>
  );
}
