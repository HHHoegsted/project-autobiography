import { useEffect, useState } from "react";
import {
  fetchAdminContentReadiness,
  type ContentReadinessItem,
} from "../../api/admin";
import { AdminSectionNavigation } from "./AdminSectionNavigation";

type ReadinessState =
  | { status: "loading" }
  | { status: "ready"; items: ContentReadinessItem[] }
  | { status: "error"; message: string };

const recordTypeLabels: Record<ContentReadinessItem["record_type"], string> = {
  education: "Education",
  employment: "Employment",
  competency: "Competency",
  project: "Project",
};

export function ContentReadiness({ onLogout }: { onLogout: () => void }) {
  const [state, setState] = useState<ReadinessState>({ status: "loading" });

  useEffect(() => {
    fetchAdminContentReadiness()
      .then((items) => setState({ status: "ready", items }))
      .catch((error: unknown) =>
        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Unable to load content readiness",
        }),
      );
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Project Autobiography
            </p>
            <h1 className="mt-3 text-3xl font-bold">Administration</h1>
          </div>
          <button
            className="rounded-lg border border-slate-700 px-4 py-2"
            onClick={onLogout}
            type="button"
          >
            Sign out
          </button>
        </header>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start">
          <AdminSectionNavigation currentPath="/admin/content-readiness" />
          <section
            aria-labelledby="readiness-heading"
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <h2 id="readiness-heading" className="text-xl font-semibold">
              Content readiness
            </h2>
            <p className="mt-2 text-slate-300">
              Review completeness and publication state before approving
              content. Source documents are not served here.
            </p>
            {state.status === "loading" && (
              <p className="mt-6 text-slate-300" role="status">
                Loading content readiness…
              </p>
            )}
            {state.status === "error" && (
              <p className="mt-6 text-rose-300" role="alert">
                {state.message}
              </p>
            )}
            {state.status === "ready" && state.items.length === 0 && (
              <p className="mt-6 text-slate-300">
                No résumé records are available for review.
              </p>
            )}
            {state.status === "ready" && state.items.length > 0 && (
              <ul className="mt-6 space-y-4">
                {state.items.map((item) => (
                  <li
                    className="rounded-xl border border-slate-800 p-4"
                    key={`${item.record_type}-${item.id}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">{item.label}</h3>
                      <span className="text-sm text-slate-400">
                        {recordTypeLabels[item.record_type]} ·{" "}
                        {item.publication_status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">
                      {item.missing_fields.length === 0
                        ? "All tracked fields are complete."
                        : `Missing: ${item.missing_fields.join(", ")}`}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Source reference:{" "}
                      {item.source_document_reference ?? "Not recorded"}
                    </p>
                    <a
                      className="mt-3 inline-block text-sm text-cyan-300 hover:text-cyan-200 focus:text-cyan-200"
                      href={item.preview_path}
                      onClick={(event) => {
                        event.preventDefault();
                        globalThis.history.pushState({}, "", item.preview_path);
                        globalThis.dispatchEvent(
                          new globalThis.PopStateEvent("popstate"),
                        );
                      }}
                    >
                      Preview public response
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
