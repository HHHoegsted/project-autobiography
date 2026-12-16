import { useState } from "react";
import type { AdminCompetency } from "../../api/admin";
import type {
  AdminEducation,
  AdminEmployment,
  AdminProject,
} from "../../api/admin";

interface CompetencyEditorProps {
  records: AdminCompetency[];
  employment: AdminEmployment[];
  education: AdminEducation[];
  projects: AdminProject[];
  savingIndex: number | null;
  onChange(index: number, changes: Partial<AdminCompetency>): void;
  onSave(index: number): void;
  onRemove(index: number): void;
  onAdd: () => void;
}

export function CompetencyEditor({
  records,
  employment,
  education,
  projects,
  savingIndex,
  onChange,
  onSave,
  onRemove,
  onAdd,
}: CompetencyEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <fieldset
      id="admin-competencies"
      className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <legend className="px-2 text-xl font-semibold">Competencies</legend>
      {records.length === 0 && (
        <p className="text-slate-300">No competencies have been added.</p>
      )}
      {records.map((record, index) =>
        editingIndex === index ? (
          <div
            className="space-y-4 rounded-xl border border-slate-800 p-4"
            key={record.id ?? index}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["slug", "Slug"],
                  ["category", "Category"],
                  ["name_da", "Name (Danish)"],
                  ["name_en", "Name (English)"],
                ] as const
              ).map(([field, label]) => (
                <label className="block space-y-2" key={field}>
                  <span className="font-medium">{label}</span>
                  <input
                    aria-label={`Competency ${index + 1} ${label}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                    value={record[field]}
                    onChange={(event) =>
                      onChange(index, { [field]: event.target.value })
                    }
                  />
                </label>
              ))}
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
                    aria-label={`Competency ${index + 1} ${label}`}
                    className="min-h-24 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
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
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-2">
                <span className="font-medium">Publication</span>
                <select
                  aria-label={`Competency ${index + 1} publication`}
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
                <span className="font-medium">Display order</span>
                <input
                  aria-label={`Competency ${index + 1} display order`}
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
            <EvidenceChoices
              competency={record}
              education={education}
              employment={employment}
              projects={projects}
              index={index}
              onChange={onChange}
            />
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
                {savingIndex === index ? "Saving…" : "Save competency"}
              </button>
              <button
                className="rounded-lg border border-rose-800 px-4 py-2 text-rose-300"
                onClick={() => {
                  if (globalThis.confirm("Remove this competency?")) {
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
                {record.name_en || "Untitled competency"}
              </h3>
              <p className="text-sm text-slate-400">
                {record.category || "Category not set"} ·{" "}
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
                  if (globalThis.confirm("Remove this competency?")) {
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
        Add competency
      </button>
    </fieldset>
  );
}

function EvidenceChoices({
  competency,
  education,
  employment,
  projects,
  index,
  onChange,
}: {
  competency: AdminCompetency;
  education: AdminEducation[];
  employment: AdminEmployment[];
  projects: AdminProject[];
  index: number;
  onChange(index: number, changes: Partial<AdminCompetency>): void;
}) {
  function toggle(
    field: "education_ids" | "employment_ids" | "project_ids",
    id: string,
  ): void {
    const ids = competency[field].includes(id)
      ? competency[field].filter((current) => current !== id)
      : [...competency[field], id];
    onChange(index, { [field]: ids });
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <fieldset className="space-y-2">
        <legend className="font-medium">Employment evidence</legend>
        {employment.map((record) => (
          <label className="flex gap-2 text-sm text-slate-300" key={record.id}>
            <input
              checked={
                record.id
                  ? competency.employment_ids.includes(record.id)
                  : false
              }
              onChange={() => record.id && toggle("employment_ids", record.id)}
              type="checkbox"
            />
            {record.title}
          </label>
        ))}
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="font-medium">Education evidence</legend>
        {education.map((record) => (
          <label className="flex gap-2 text-sm text-slate-300" key={record.id}>
            <input
              checked={
                record.id ? competency.education_ids.includes(record.id) : false
              }
              onChange={() => record.id && toggle("education_ids", record.id)}
              type="checkbox"
            />
            {record.title}
          </label>
        ))}
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="font-medium">Project evidence</legend>
        {projects.map((record) => (
          <label className="flex gap-2 text-sm text-slate-300" key={record.id}>
            <input
              checked={
                record.id ? competency.project_ids.includes(record.id) : false
              }
              onChange={() => record.id && toggle("project_ids", record.id)}
              type="checkbox"
            />
            {record.title_en}
          </label>
        ))}
      </fieldset>
    </div>
  );
}
