import type { ProfileResponse } from "../../api/resume";

type ProfileStatus = "loading" | "error" | "ready";

/** Present the published personal introduction without inventing content. */
export function AboutSection({
  status,
  profile,
}: {
  status: ProfileStatus;
  profile: ProfileResponse;
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-panel scroll-mt-8 rounded-2xl p-6 sm:p-8"
    >
      <h2 id="about-heading" className="text-xl font-semibold">
        About
      </h2>
      {status === "loading" && (
        <p className="mt-3 text-slate-300" role="status">
          Loading published profile…
        </p>
      )}
      {status === "error" && (
        <p className="mt-3 text-slate-300" role="status">
          Published profile is temporarily unavailable.
        </p>
      )}
      {status === "ready" && (
        <p className="mt-3 max-w-3xl whitespace-pre-line leading-7 text-slate-300">
          {profile.profile?.about_en ??
            "About information is not published yet."}
        </p>
      )}
    </section>
  );
}
