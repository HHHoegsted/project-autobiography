import { useState } from "react";
import type { AdminProject } from "../../api/admin";

interface ProjectEditorProps {
  records: AdminProject[];
  savingIndex: number | null;
  onChange(index: number, changes: Partial<AdminProject>): void;
  onSave(index: number): void;
  onRemove(index: number): void;
  onAdd: () => void;
}

const textFields = [
  ["title_da", "Danish title"],
  ["title_en", "English title"],
  ["summary_da", "Summary (Danish)"],
  ["summary_en", "Summary (English)"],
  ["problem_da", "Problem (Danish)"],
  ["problem_en", "Problem (English)"],
  ["solution_da", "Solution (Danish)"],
  ["solution_en", "Solution (English)"],
  ["outcomes_da", "Outcomes (Danish)"],
  ["outcomes_en", "Outcomes (English)"],
  ["architecture_da", "Architecture (Danish)"],
  ["architecture_en", "Architecture (English)"],
  ["challenges_da", "Engineering challenges (Danish)"],
  ["challenges_en", "Engineering challenges (English)"],
  ["lessons_learned_da", "Lessons learned (Danish)"],
  ["lessons_learned_en", "Lessons learned (English)"],
  ["technologies", "Technologies"],
  ["repository_url", "Repository URL"],
] as const;

export function ProjectEditor({
  records,
  savingIndex,
  onChange,
  onSave,
  onRemove,
  onAdd,
}: ProjectEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <fieldset className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <legend className="px-2 text-xl font-semibold">Projects</legend>
      {records.length === 0 && (
        <p className="text-slate-300">
          No project case studies have been added.
        </p>
      )}
      {records.map((record, index) =>
        editingIndex === index ? (
          <div
            className="space-y-4 rounded-xl border border-slate-800 p-4"
            key={record.id ?? index}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="font-medium">Slug</span>
                <input
                  aria-label={`Project ${index + 1} slug`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record.slug}
                  onChange={(event) =>
                    onChange(index, { slug: event.target.value })
                  }
                />
              </label>
              <label className="space-y-2">
                <span className="font-medium">Publication</span>
                <select
                  aria-label={`Project ${index + 1} publication`}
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
            {textFields.map(([field, label]) => (
              <label className="block space-y-2" key={field}>
                <span className="font-medium">{label}</span>
                <textarea
                  aria-label={`Project ${index + 1} ${label}`}
                  className="min-h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                  value={record[field] ?? ""}
                  onChange={(event) =>
                    onChange(index, { [field]: event.target.value || null })
                  }
                />
              </label>
            ))}
            <label className="block space-y-2">
              <span className="font-medium">Display order</span>
              <input
                aria-label={`Project ${index + 1} display order`}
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
                {savingIndex === index ? "Saving…" : "Save project"}
              </button>
              <button
                className="rounded-lg border border-rose-800 px-4 py-2 text-rose-300"
                onClick={() => {
                  if (globalThis.confirm("Remove this project?")) {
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
                {record.title_en || "Untitled project"}
              </h3>
              <p className="text-sm text-slate-400">
                {record.slug} · {record.publication_status}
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
                  if (globalThis.confirm("Remove this project?")) {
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
        Add project
      </button>
    </fieldset>
  );
}
