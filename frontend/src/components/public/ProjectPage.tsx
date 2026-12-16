import { useEffect, useState } from "react";
import { fetchProject, type ProjectRecord } from "../../api/resume";

type ProjectState =
  | { status: "loading" }
  | { status: "ready"; project: ProjectRecord }
  | { status: "not-found" }
  | { status: "error" };

export function ProjectPage({ slug }: { slug: string }) {
  const [state, setState] = useState<ProjectState>({ status: "loading" });

  useEffect(() => {
    setState({ status: "loading" });
    fetchProject(slug)
      .then((project) => setState({ status: "ready", project }))
      .catch((error: unknown) => {
        setState({
          status:
            error instanceof Error && error.message === "Project not found"
              ? "not-found"
              : "error",
        });
      });
  }, [slug]);

  useEffect(() => {
    if (state.status === "ready") {
      document.title = `${state.project.title_en} · Project Autobiography`;
    } else {
      document.title = "Project case study · Project Autobiography";
    }
  }, [state]);

  if (state.status === "loading") {
    return <ProjectPageMessage message="Loading project case study…" />;
  }

  if (state.status === "not-found") {
    return (
      <ProjectPageMessage message="This project case study is not available." />
    );
  }

  if (state.status === "error") {
    return (
      <ProjectPageMessage message="Project case studies are temporarily unavailable." />
    );
  }

  const { project } = state;
  const query = new globalThis.URLSearchParams(globalThis.location.search);
  const competencySlug = query.get("competency");
  const returnHref = competencySlug
    ? `/competencies?competency=${encodeURIComponent(competencySlug)}`
    : "/projects#projects";
  const sections = [
    { id: "problem", heading: "The problem", content: project.problem_en },
    { id: "solution", heading: "The solution", content: project.solution_en },
    {
      id: "architecture",
      heading: "Architecture",
      content: project.architecture_en,
    },
    {
      id: "challenges",
      heading: "Engineering challenges",
      content: project.challenges_en,
    },
    { id: "outcomes", heading: "Outcomes", content: project.outcomes_en },
    {
      id: "lessons-learned",
      heading: "Lessons learned",
      content: project.lessons_learned_en,
    },
  ].filter(
    (
      section,
    ): section is {
      id: string;
      heading: string;
      content: string;
    } => Boolean(section.content),
  );
  return (
    <div className="destination-project-page">
      <article id={`project-${project.slug}`} className="project-case-study">
        <nav
          aria-label="Case study navigation"
          className="project-case-study-nav"
        >
          <a className="inline-route-link" href={returnHref}>
            {competencySlug
              ? "Back to competency evidence"
              : "Back to projects"}
          </a>
        </nav>
        <header className="project-case-study-header">
          <p className="eyebrow">Project case study</p>
          <h1>{project.title_en}</h1>
          {project.summary_en && <p>{project.summary_en}</p>}
        </header>
        <div className="project-case-study-layout">
          <aside
            className="project-case-study-aside"
            aria-label="Project details"
          >
            {project.technologies && (
              <div>
                <p className="eyebrow">Built with</p>
                <p>{project.technologies}</p>
              </div>
            )}
            {project.repository_url && (
              <a
                className="inline-route-link"
                href={project.repository_url}
                rel="noreferrer"
                target="_blank"
              >
                View public repository
              </a>
            )}
            {sections.length > 0 && (
              <nav aria-label="Case study sections">
                <p className="eyebrow">On this page</p>
                <ol>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
          <div className="project-case-study-sections">
            {sections.length > 0 ? (
              sections.map((section) => (
                <ProjectSection
                  content={section.content}
                  heading={section.heading}
                  id={section.id}
                  key={section.id}
                />
              ))
            ) : (
              <p className="destination-message">
                More details for this case study are not published yet.
              </p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function ProjectPageMessage({ message }: { message: string }) {
  return (
    <div className="destination-project-page">
      <div className="project-case-study project-case-study-message">
        <a className="inline-route-link" href="/projects#projects">
          Back to projects
        </a>
        <p role="status">{message}</p>
      </div>
    </div>
  );
}

function ProjectSection({
  id,
  heading,
  content,
}: {
  id: string;
  heading: string;
  content: string;
}) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      id={id}
      className="project-section"
    >
      <h2 id={`${id}-heading`}>{heading}</h2>
      <p>{content}</p>
    </section>
  );
}
