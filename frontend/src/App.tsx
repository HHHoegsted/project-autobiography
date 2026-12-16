import { useEffect, useState } from "react";
import { fetchHealth } from "./api/health";
import {
  fetchEducation,
  fetchEmployment,
  fetchCompetencies,
  fetchProjects,
  fetchProfile,
  type CompetencyRecord,
  type EducationRecord,
  type EmploymentRecord,
  type ProfileResponse,
  type ProjectRecord,
} from "./api/resume";
import { AboutSection } from "./components/public/AboutSection";
import { ContactSection } from "./components/public/ContactSection";
import { CompetencyExplorer } from "./components/public/CompetencyExplorer";
import { PrimaryNavigation } from "./components/public/PrimaryNavigation";
import { ProfileHeader } from "./components/public/ProfileHeader";
import { ProjectPortfolio } from "./components/public/ProjectPortfolio";
import { ResumeSection } from "./components/public/ResumeSection";

type HealthState = "loading" | "healthy" | "error";
type ContentState =
  | { status: "loading" | "error" }
  | {
      status: "ready";
      education: EducationRecord[];
      employment: EmploymentRecord[];
      competencies: CompetencyRecord[];
      projects: ProjectRecord[];
      profile: ProfileResponse;
    };

function focusHashTarget(): void {
  const targetId = globalThis.location.hash.slice(1);
  if (!targetId) {
    return;
  }

  const decodedTargetId = decodeURIComponent(targetId);
  const targets = Array.from(document.querySelectorAll("[id]")).filter(
    (element) => element.id === decodedTargetId,
  );
  const target = targets[0];
  if (!target) {
    return;
  }

  targets.forEach((element) => {
    element.classList.add("evidence-target-highlight");
    const details = element.closest("details");
    if (details) {
      details.open = true;
    }
  });

  const details = target.closest("details");
  const focusTarget = details?.querySelector("summary") ?? target;
  if (focusTarget instanceof globalThis.HTMLElement) {
    focusTarget.focus({ preventScroll: true });
  }
  target.scrollIntoView?.({
    behavior: globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
  globalThis.setTimeout(() => {
    targets.forEach((element) =>
      element.classList.remove("evidence-target-highlight"),
    );
  }, 1800);
}

export default function App() {
  const [health, setHealth] = useState<HealthState>("loading");
  const [content, setContent] = useState<ContentState>({ status: "loading" });

  useEffect(() => {
    fetchHealth()
      .then(() => setHealth("healthy"))
      .catch(() => setHealth("error"));
  }, []);

  useEffect(() => {
    if (content.status !== "ready") {
      return;
    }

    focusHashTarget();
    globalThis.addEventListener("hashchange", focusHashTarget);
    return () => globalThis.removeEventListener("hashchange", focusHashTarget);
  }, [content.status]);

  useEffect(() => {
    Promise.all([
      fetchEducation(),
      fetchEmployment(),
      fetchCompetencies(),
      fetchProjects(),
      fetchProfile(),
    ])
      .then(([education, employment, competencies, projects, profile]) =>
        setContent({
          status: "ready",
          education,
          employment,
          competencies,
          projects,
          profile: profile ?? { profile: null, links: [] },
        }),
      )
      .catch(() => setContent({ status: "error" }));
  }, []);

  return (
    <main className="site-shell min-h-screen px-[var(--page-gutter)] py-5 text-[var(--color-copy)] sm:py-8">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-[var(--color-cyan)] focus:px-4 focus:py-2 focus:text-[var(--color-ink)]"
        href="#profile"
      >
        Skip to profile
      </a>
      <div className="mx-auto flex max-w-[var(--content-width)] flex-col gap-16">
        <PrimaryNavigation />
        <header className="space-y-12">
          <ProfileHeader
            status={content.status}
            profile={
              content.status === "ready"
                ? content.profile
                : { profile: null, links: [] }
            }
          />
        </header>
        <AboutSection
          status={content.status}
          profile={
            content.status === "ready"
              ? content.profile
              : { profile: null, links: [] }
          }
        />
        <section
          aria-labelledby="status-heading"
          className="section-panel rounded-2xl p-6"
        >
          <h2 id="status-heading" className="text-xl font-semibold">
            Local system status
          </h2>
          <p
            className="mt-2 text-slate-300"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {health === "loading" && "Checking the backend…"}
            {health === "healthy" && "Backend and database are connected."}
            {health === "error" && "The backend health check is unavailable."}
          </p>
        </section>
        <ResumeSection
          status={content.status}
          education={content.status === "ready" ? content.education : []}
          employment={content.status === "ready" ? content.employment : []}
        />
        {content.status === "ready" && (
          <CompetencyExplorer
            competencies={content.competencies}
            education={content.education}
            employment={content.employment}
            projects={content.projects}
          />
        )}
        {content.status === "ready" && (
          <ProjectPortfolio projects={content.projects} />
        )}
        {content.status === "ready" && (
          <ContactSection profile={content.profile} />
        )}
      </div>
    </main>
  );
}
