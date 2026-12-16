import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { type CompetencyRecord } from "../api/resume";
import { AboutSection } from "../components/public/AboutSection";
import { CareerTimeline } from "../components/public/CareerTimeline";
import { CompetencyExplorer } from "../components/public/CompetencyExplorer";
import { ContactSection } from "../components/public/ContactSection";
import { EducationList } from "../components/public/EducationList";
import { EmploymentTimeline } from "../components/public/EmploymentTimeline";
import { ProfileHeader } from "../components/public/ProfileHeader";
import { ProjectPortfolio } from "../components/public/ProjectPortfolio";
import { usePublicContent } from "../components/public/PublicContentContext";
import { ProjectPage } from "../components/public/ProjectPage";

function PageFrame({
  eyebrow,
  title,
  intro,
  hideHeading = false,
  compactHeader = false,
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  hideHeading?: boolean;
  compactHeader?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={`destination-page ${className}`.trim()}>
      <header
        className={`destination-header ${compactHeader ? "destination-header-compact" : ""}`}
      >
        <p className="eyebrow">{eyebrow}</p>
        {!hideHeading && <h1 data-page-heading>{title}</h1>}
        <p>{intro}</p>
      </header>
      {children}
    </article>
  );
}

function ContentStateMessage({ message }: { message: string }) {
  return (
    <div className="destination-message" role="status">
      {message}
    </div>
  );
}

function useReadyContent() {
  const state = usePublicContent();
  return state.status === "ready" ? state.data : null;
}

/** Present a curated homepage while preserving conventional entry points. */
export function HomePage() {
  const state = usePublicContent();
  const data = state.status === "ready" ? state.data : null;
  return (
    <article className="destination-page homepage-page">
      <section className="destination-hero-grid">
        <div>
          <ProfileHeader
            profile={data?.profile ?? { profile: null, links: [] }}
            status={state.status}
            experienceHref="/experience"
            projectsHref="/projects"
            showWorkingPrinciple={false}
          />
        </div>
        <div className="signature-frame" aria-label="Homepage visual preview">
          <p className="eyebrow">Signature object</p>
          <div className="signature-object signature-object-machine">
            <span>Automation / human review</span>
          </div>
          <p>
            A future interactive demonstration will use synthetic documents to
            show how automation and human judgment work together.
          </p>
        </div>
      </section>
      <section
        className="destination-preview-grid"
        aria-label="Explore destinations"
      >
        <Link className="destination-preview" to="/employment">
          <span className="eyebrow">01 / Employment</span>
          <strong>Where and when the work happened.</strong>
        </Link>
        <Link className="destination-preview" to="/competencies">
          <span className="eyebrow">02 / Skills</span>
          <strong>How professional capability is evidenced.</strong>
        </Link>
        <Link className="destination-preview" to="/about">
          <span className="eyebrow">03 / About</span>
          <strong>The person and philosophy behind the work.</strong>
        </Link>
      </section>
    </article>
  );
}

/** Present the narrative career destination. */
export function ExperiencePage() {
  const data = useReadyContent();
  if (!data) {
    return (
      <PageFrame
        eyebrow="Experience"
        intro="The career story is loading from published records."
        title="Experience"
      >
        <ContentStateMessage message="Published experience is temporarily unavailable." />
      </PageFrame>
    );
  }
  return (
    <PageFrame
      eyebrow="Experience"
      intro="A narrative view of the experiences that shaped my professional capabilities."
      title="The career path"
    >
      <section className="destination-panel">
        <CareerTimeline
          education={data.education}
          employment={data.employment}
        />
      </section>
      <div className="experience-route-links">
        <Link className="inline-route-link" to="/employment">
          View factual employment history
        </Link>
        <Link className="inline-route-link" to="/education">
          View education and lifelong learning
        </Link>
      </div>
    </PageFrame>
  );
}

/** Present factual employment history for recruiter-oriented retrieval. */
export function EmploymentPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="Employment"
      intro="A direct, chronological record of published roles, responsibilities and achievements."
      title="Employment history"
    >
      {!data ? (
        <ContentStateMessage message="Employment history is temporarily unavailable." />
      ) : (
        <section className="destination-panel" id="employment">
          {data.employment.length ? (
            <EmploymentTimeline records={data.employment} />
          ) : (
            <ContentStateMessage message="Employment records are not published yet." />
          )}
        </section>
      )}
    </PageFrame>
  );
}

/** Present formal education and lifelong learning as a direct destination. */
export function EducationPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="Education"
      intro="Formal education, professional learning and the studies that support the work."
      title="Education and learning"
    >
      {!data ? (
        <ContentStateMessage message="Education history is temporarily unavailable." />
      ) : (
        <section className="destination-panel" id="education">
          {data.education.length ? (
            <EducationList records={data.education} />
          ) : (
            <ContentStateMessage message="Education records are not published yet." />
          )}
        </section>
      )}
    </PageFrame>
  );
}

/** Present the published project index. */
export function ProjectsPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="Projects"
      intro="Selected case studies showing how ideas become useful, maintainable software."
      title="Selected work"
    >
      {!data ? (
        <ContentStateMessage message="Projects are temporarily unavailable." />
      ) : (
        <ProjectPortfolio projects={data.projects} />
      )}
    </PageFrame>
  );
}

/** Present the competency explorer as a first-class destination. */
export function CompetenciesPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="Skills"
      intro="Select a category, then open a competency to explore the evidence behind it."
      title="Competency explorer"
      compactHeader
      className="competency-page"
      hideHeading
    >
      {!data ? (
        <ContentStateMessage message="Competencies are temporarily unavailable." />
      ) : (
        <CompetencyExplorer
          competencies={data.competencies}
          education={data.education}
          employment={data.employment}
          projects={data.projects}
        />
      )}
    </PageFrame>
  );
}

/** Present one competency with direct evidence links. */
export function CompetencyDetailPage() {
  const data = useReadyContent();
  const { competencySlug } = useParams();
  const competency = data?.competencies.find(
    (item) => item.slug === competencySlug,
  );
  if (!data || !competency) {
    return (
      <PageFrame
        eyebrow="Skills"
        intro="This competency is not available as published content."
        title="Competency not found"
      >
        <ContentStateMessage message="The requested competency is not available." />
      </PageFrame>
    );
  }
  return (
    <PageFrame
      eyebrow={competency.category}
      intro={competency.description_en ?? "Published evidence from my work."}
      title={competency.name_en}
    >
      <CompetencyEvidence competency={competency} data={data} />
    </PageFrame>
  );
}

function CompetencyEvidence({
  competency,
  data,
}: {
  competency: CompetencyRecord;
  data: NonNullable<ReturnType<typeof useReadyContent>>;
}) {
  const employment = new Map(data.employment.map((item) => [item.id, item]));
  const education = new Map(data.education.map((item) => [item.id, item]));
  const projects = new Map(data.projects.map((item) => [item.id, item]));
  return (
    <div className="destination-evidence-grid">
      <EvidenceGroup
        heading="Employment"
        items={competency.employment_evidence.map((item) => ({
          id: item.id,
          title: item.title ?? "Employment record",
          detail: item.organisation ?? "Employment",
          href: `/employment#employment-${item.id}`,
          available: employment.has(item.id),
        }))}
      />
      <EvidenceGroup
        heading="Education"
        items={competency.education_evidence.map((item) => ({
          id: item.id,
          title: item.title,
          detail: education.get(item.id)?.group_label ?? "Education",
          href: `/education#education-${item.id}`,
          available: education.has(item.id),
        }))}
      />
      <EvidenceGroup
        heading="Projects"
        items={competency.project_evidence.map((item) => ({
          id: item.id,
          title: item.title,
          detail: "Project case study",
          href: `/projects/${item.slug}?from=competency&competency=${competency.slug}`,
          available: projects.has(item.id),
        }))}
      />
    </div>
  );
}

function EvidenceGroup({
  heading,
  items,
}: {
  heading: string;
  items: Array<{
    id: string;
    title: string;
    detail: string;
    href: string;
    available: boolean;
  }>;
}) {
  return (
    <section
      className="destination-panel"
      aria-labelledby={`${heading}-evidence`}
    >
      <h2 id={`${heading}-evidence`}>{heading}</h2>
      {items.length === 0 ? (
        <p className="muted-copy">No published evidence is linked yet.</p>
      ) : (
        <ul className="destination-link-list">
          {items.map((item) => (
            <li key={item.id}>
              {item.available ? (
                <Link to={item.href}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </Link>
              ) : (
                <span>
                  <strong>{item.title}</strong>
                  <span className="muted-copy">
                    Related record is not published.
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Present the published personal introduction. */
export function AboutPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="About"
      intro="The person, perspective and professional philosophy behind the portfolio."
      title="About me"
    >
      <AboutSection
        profile={data?.profile ?? { profile: null, links: [] }}
        status={data ? "ready" : "loading"}
      />
    </PageFrame>
  );
}

/** Present approved contact routes without inventing personal information. */
export function ContactPage() {
  const data = useReadyContent();
  return (
    <PageFrame
      eyebrow="Contact"
      intro="Use the approved professional channels below to get in touch."
      title="Start a conversation"
    >
      <ContactSection profile={data?.profile ?? { profile: null, links: [] }} />
    </PageFrame>
  );
}

/** Present the safe, predefined terminal experience. */
export function TerminalPage() {
  return (
    <PageFrame
      eyebrow="Optional interface"
      intro="A simulated terminal for exploring published résumé information."
      title="Terminal"
    >
      <section className="terminal-frame" aria-labelledby="terminal-heading">
        <h2 id="terminal-heading">Project Autobiography shell</h2>
        <p className="muted-copy">
          This is a safe simulation. Commands never reach an operating system
          shell.
        </p>
        <div className="terminal-output" role="log" aria-live="polite">
          <p>Type `help` to see the available résumé commands.</p>
        </div>
        <label className="terminal-input-label" htmlFor="terminal-command">
          Command
        </label>
        <input
          aria-describedby="terminal-help"
          className="terminal-input"
          id="terminal-command"
          placeholder="help"
          type="text"
        />
        <p className="muted-copy" id="terminal-help">
          Interactive command handling will be added without exposing a real
          shell.
        </p>
      </section>
    </PageFrame>
  );
}

export function ProjectRoutePage() {
  const { projectSlug } = useParams();
  return <ProjectPage slug={projectSlug ?? ""} />;
}
