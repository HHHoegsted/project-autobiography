import { useEffect, useState } from "react";
import { fetchAdminPreview, type AdminPreview } from "../../api/admin";
import { AdminSectionNavigation } from "./AdminSectionNavigation";

type PreviewState =
  | { status: "loading" }
  | { status: "ready"; preview: AdminPreview }
  | { status: "error"; message: string };

export function ContentPreview({
  path,
  onLogout,
}: {
  path: string;
  onLogout: () => void;
}) {
  const [state, setState] = useState<PreviewState>({ status: "loading" });

  useEffect(() => {
    fetchAdminPreview(path)
      .then((preview) => setState({ status: "ready", preview }))
      .catch((error: unknown) =>
        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Unable to load content preview",
        }),
      );
  }, [path]);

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
            aria-labelledby="preview-heading"
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <a
              className="text-sm text-cyan-300 hover:text-cyan-200 focus:text-cyan-200"
              href="/admin/content-readiness"
            >
              Back to content readiness
            </a>
            <h2 id="preview-heading" className="mt-4 text-xl font-semibold">
              Public response preview
            </h2>
            <p className="mt-2 text-slate-300">
              This preview uses the same response shape as the public API. Draft
              content is visible only to authenticated administrators.
            </p>
            {state.status === "loading" && (
              <p className="mt-6 text-slate-300" role="status">
                Loading preview…
              </p>
            )}
            {state.status === "error" && (
              <p className="mt-6 text-rose-300" role="alert">
                {state.message}
              </p>
            )}
            {state.status === "ready" && (
              <pre className="mt-6 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                {JSON.stringify(state.preview.content, null, 2)}
              </pre>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
