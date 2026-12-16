import { useState } from "react";
import type { AdminContent } from "../../api/admin";

interface ProfileEditorProps {
  content: AdminContent;
  onChange: (content: AdminContent) => void;
  onSave: () => void;
}

export function ProfileEditor({
  content,
  onChange,
  onSave,
}: ProfileEditorProps) {
  const [editing, setEditing] = useState(false);

  return (
    <fieldset
      id="admin-profile"
      className="grid scroll-mt-24 gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:grid-cols-2"
    >
      <legend className="px-2 text-xl font-semibold">Profile</legend>
      {!editing ? (
        <article className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
          <div>
            <h3 className="font-semibold">
              {content.profile.display_name || "Unnamed profile"}
            </h3>
            <p className="text-sm text-slate-400">
              {content.profile.professional_title ||
                "Professional title not set"}{" "}
              · {content.profile.publication_status}
            </p>
          </div>
          <button
            className="rounded-lg border border-slate-700 px-3 py-2"
            onClick={() => setEditing(true)}
            type="button"
          >
            Edit
          </button>
        </article>
      ) : (
        <>
          {(
            [
              ["display_name", "Display name"],
              ["professional_title", "Professional title"],
              ["email", "Email"],
              ["location", "Location"],
              ["summary_en", "Summary (English)"],
              ["summary_da", "Summary (Danish)"],
              ["about_en", "About (English)"],
              ["about_da", "About (Danish)"],
            ] as const
          ).map(([field, label]) => (
            <label className="block space-y-2" key={field}>
              <span className="font-medium">{label}</span>
              <textarea
                className="min-h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
                value={content.profile[field] ?? ""}
                onChange={(event) =>
                  onChange({
                    ...content,
                    profile: {
                      ...content.profile,
                      [field]: event.target.value,
                    },
                  })
                }
              />
            </label>
          ))}
          <label className="block space-y-2">
            <span className="font-medium">Publication</span>
            <select
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2"
              value={content.profile.publication_status}
              onChange={(event) =>
                onChange({
                  ...content,
                  profile: {
                    ...content.profile,
                    publication_status: event.target.value as
                      "DRAFT" | "PUBLISHED",
                  },
                })
              }
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
            </select>
          </label>
          <div className="flex gap-3 sm:col-span-2">
            <button
              className="rounded-lg bg-cyan-300 px-4 py-2 font-semibold text-slate-950"
              onClick={() => {
                onSave();
                setEditing(false);
              }}
              type="button"
            >
              Save profile
            </button>
            <button
              className="rounded-lg border border-slate-700 px-4 py-2"
              onClick={() => setEditing(false)}
              type="button"
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </fieldset>
  );
}
