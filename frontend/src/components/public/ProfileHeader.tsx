import type { ProfileResponse } from "../../api/resume";

type ProfileStatus = "loading" | "error" | "ready";

/** Present the published profile as the public résumé entry point. */
export function ProfileHeader({
  status,
  profile,
  projectsHref = "#projects",
  experienceHref = "#employment",
  showWorkingPrinciple = true,
}: {
  status: ProfileStatus;
  profile: ProfileResponse;
  projectsHref?: string;
  experienceHref?: string;
  showWorkingPrinciple?: boolean;
}) {
  const publicProfile = profile.profile;

  return (
    <div
      id="profile"
      className="grid scroll-mt-8 gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:items-end"
    >
      <div className="space-y-6">
        <p className="eyebrow">Independent-minded professional · Helsingør</p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-[var(--color-copy)] sm:text-7xl lg:text-8xl">
          {publicProfile?.display_name ?? "Project Autobiography"}
        </h1>
        {status === "loading" && (
          <p
            className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]"
            role="status"
          >
            Loading published profile…
          </p>
        )}
        {status === "error" && (
          <p
            className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]"
            role="status"
          >
            Published profile is temporarily unavailable.
          </p>
        )}
        {status === "ready" && publicProfile && (
          <>
            {publicProfile.professional_title && (
              <p className="text-xl text-[var(--color-orange)]">
                {publicProfile.professional_title}
              </p>
            )}
            {publicProfile.summary_en && (
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                {publicProfile.summary_en}
              </p>
            )}
          </>
        )}
        {status === "ready" && !publicProfile && (
          <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
            Profile information is not published yet.
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            className="focus-ring rounded-full bg-[var(--color-cyan)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-white"
            href={experienceHref}
          >
            Explore experience
          </a>
          <a
            className="focus-ring rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-copy)] transition-colors hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]"
            href={projectsHref}
          >
            View projects
          </a>
        </div>
      </div>
      {showWorkingPrinciple && (
        <aside className="section-panel relative overflow-hidden rounded-2xl p-6 lg:mb-2">
          <div className="absolute -right-10 -top-10 size-32 rounded-full border border-[var(--color-orange)]/30" />
          <div className="absolute -right-4 -top-4 size-20 rounded-full border border-[var(--color-cyan)]/40" />
          <p className="eyebrow">Working principle</p>
          <p className="mt-8 max-w-xs text-2xl font-medium leading-tight text-[var(--color-copy)]">
            Computers can propose. Humans decide.
          </p>
          <p className="mt-8 text-sm leading-6 text-[var(--color-muted)]">
            A living record of experience, evidence and the systems behind the
            work.
          </p>
        </aside>
      )}
    </div>
  );
}
