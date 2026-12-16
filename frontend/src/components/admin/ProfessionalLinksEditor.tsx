import { useState } from "react";
import type { AdminContent, AdminLink } from "../../api/admin";

interface ProfessionalLinksEditorProps {
  content: AdminContent;
  onChange: (content: AdminContent) => void;
  onAdd: () => void;
  onSave: () => void;
  onRemove: (index: number) => void;
}

export function ProfessionalLinksEditor({
  content,
  onChange,
  onAdd,
  onSave,
  onRemove,
}: ProfessionalLinksEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  function updateLink(index: number, changes: Partial<AdminLink>) {
    const links = [...content.links];
    links[index] = { ...links[index], ...changes };
    onChange({ ...content, links });
  }

  return (
    <fieldset
      id="admin-links"
      className="scroll-mt-24 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <legend className="px-2 text-xl font-semibold">Professional links</legend>
      {content.links.map((link, index) =>
        editingIndex === index ? (
          <div
            className="grid gap-3 border-b border-slate-800 pb-4 sm:grid-cols-[1fr_2fr_1fr_auto]"
            key={link.id ?? index}
          >
            <input
              aria-label={`Link ${index + 1} label`}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              placeholder="Label"
              value={link.label}
              onChange={(event) =>
                updateLink(index, { label: event.target.value })
              }
            />
            <input
              aria-label={`Link ${index + 1} URL`}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              placeholder="https://"
              value={link.url}
              onChange={(event) =>
                updateLink(index, { url: event.target.value })
              }
            />
            <select
              aria-label={`Link ${index + 1} publication`}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={link.publication_status}
              onChange={(event) =>
                updateLink(index, {
                  publication_status: event.target.value as
                    "DRAFT" | "PUBLISHED",
                })
              }
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
            <button
              className="rounded-lg bg-cyan-300 px-3 py-2 font-semibold text-slate-950"
              onClick={() => {
                onSave();
                setEditingIndex(null);
              }}
              type="button"
            >
              Save link
            </button>
            <button
              className="rounded-lg border border-rose-800 px-3 py-2 text-rose-300"
              onClick={() => {
                if (globalThis.confirm("Remove this professional link?")) {
                  onRemove(index);
                  setEditingIndex(null);
                }
              }}
              type="button"
            >
              Remove
            </button>
          </div>
        ) : (
          <article
            className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4"
            key={link.id ?? index}
          >
            <div>
              <h3 className="font-semibold">{link.label || "Unnamed link"}</h3>
              <p className="text-sm text-slate-400">
                {link.url} · {link.publication_status}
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
                  if (globalThis.confirm("Remove this professional link?")) {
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
          setEditingIndex(content.links.length);
        }}
        type="button"
      >
        Add link
      </button>
    </fieldset>
  );
}
