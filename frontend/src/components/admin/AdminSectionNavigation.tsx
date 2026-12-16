const sections = [
  { path: "/admin/profile", label: "Profile" },
  { path: "/admin/education", label: "Education" },
  { path: "/admin/competencies", label: "Competencies" },
  { path: "/admin/links", label: "Professional links" },
  { path: "/admin/employment", label: "Employment" },
  { path: "/admin/projects", label: "Projects" },
  { path: "/admin/content-readiness", label: "Content readiness" },
] as const;

export function AdminSectionNavigation({
  currentPath,
}: {
  currentPath: string;
}) {
  return (
    <nav
      aria-label="Administration sections"
      className="rounded-2xl border border-slate-800 bg-slate-900 p-3 lg:sticky lg:top-4 lg:self-start"
    >
      <p className="px-3 pb-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
        Sections
      </p>
      <ul className="flex gap-2 overflow-x-auto lg:block lg:space-y-1">
        {sections.map((section) => (
          <li className="shrink-0" key={section.path}>
            <a
              aria-current={currentPath === section.path ? "page" : undefined}
              className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-cyan-300 focus:bg-slate-800 focus:text-cyan-300 focus:outline-2 focus:outline-offset-2 focus:outline-cyan-300"
              href={section.path}
              onClick={(event) => {
                event.preventDefault();
                globalThis.history.pushState({}, "", section.path);
                globalThis.dispatchEvent(
                  new globalThis.PopStateEvent("popstate"),
                );
              }}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
