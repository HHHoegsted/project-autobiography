import type { ProjectRecord } from "../../api/resume";

export function ProjectPortfolio({ projects }: { projects: ProjectRecord[] }) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="project-portfolio"
    >
      <header className="project-portfolio-header">
        <div>
          <p className="eyebrow">Case studies</p>
          <h2 id="projects-heading">Selected work</h2>
        </div>
        <p className="project-portfolio-count">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
      </header>
      {projects.length === 0 ? (
        <p className="destination-message">Projects are not published yet.</p>
      ) : (
        <ul className="project-portfolio-list">
          {projects.map((project) => (
            <li className="project-portfolio-item" key={project.id}>
              <article
                className="project-card"
                id={`project-${project.slug}`}
                aria-labelledby={`project-${project.slug}-heading`}
              >
                <div className="project-card-index" aria-hidden="true">
                  {String(project.display_order).padStart(2, "0")}
                </div>
                <div className="project-card-content">
                  <p className="eyebrow">Project case study</p>
                  <h3 id={`project-${project.slug}-heading`}>
                    {project.title_en}
                  </h3>
                  {project.summary_en && (
                    <p className="project-card-summary">{project.summary_en}</p>
                  )}
                  {project.technologies && (
                    <p className="project-card-technologies">
                      <span>Built with</span> {project.technologies}
                    </p>
                  )}
                  <a
                    className="inline-route-link project-card-link"
                    href={`/projects/${project.slug}`}
                  >
                    Read the case study
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
