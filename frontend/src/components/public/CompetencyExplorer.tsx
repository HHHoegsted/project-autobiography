import { lazy, useEffect, useRef, useState } from "react";
import type {
  CompetencyRecord,
  EducationRecord,
  EmploymentRecord,
  ProjectRecord,
  ResumeDate,
} from "../../api/resume";
import { SceneHost } from "./SceneHost";

type CompetencyExplorerProps = {
  competencies: CompetencyRecord[];
  education: EducationRecord[];
  employment: EmploymentRecord[];
  projects: ProjectRecord[];
};

type CompetencyCategory = {
  name: string;
  competencies: CompetencyRecord[];
};

const LazyInteractiveCompetencyScene = lazy(() =>
  import("./InteractiveCompetencyScene").then(
    ({ InteractiveCompetencyScene }) => ({
      default: InteractiveCompetencyScene,
    }),
  ),
);

type EvidenceType = "employment" | "education" | "project";

type EvidenceNode = {
  id: string;
  type: EvidenceType;
  label: string;
  detail: string;
  href: string;
  period?: string;
  group?: string;
  summary?: string;
  technologies?: string;
  highlights?: string[];
};

function groupByCategory(
  competencies: CompetencyRecord[],
): CompetencyCategory[] {
  const categories = new Map<string, CompetencyRecord[]>();

  competencies.forEach((competency) => {
    const category = categories.get(competency.category) ?? [];
    category.push(competency);
    categories.set(competency.category, category);
  });

  return [...categories.entries()]
    .map(([name, categoryCompetencies]) => ({
      name,
      competencies: categoryCompetencies,
    }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

function formatDate(date: ResumeDate): string | null {
  if (!date.value) {
    return null;
  }
  if (date.precision === "YEAR") {
    return date.value.slice(0, 4);
  }
  if (date.precision === "MONTH") {
    return date.value.slice(0, 7);
  }
  return date.value;
}

function formatPeriod(record: EmploymentRecord): string | null {
  const start = formatDate(record.start_date);
  const end = formatDate(record.end_date) ?? "Ongoing";
  return start ? `${start} – ${end}` : null;
}

function splitPublishedLines(...values: (string | null)[]): string[] {
  return values.flatMap((value) =>
    value
      ? value
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
      : [],
  );
}

function getEducationCategoryLabel(category: string): string {
  return category === "MODULE"
    ? "Module"
    : category === "COURSE"
      ? "Course"
      : "Education";
}

function getEvidenceNodes(
  competency: CompetencyRecord,
  employmentById: Map<string, EmploymentRecord>,
  educationById: Map<string, EducationRecord>,
  projectsById: Map<string, ProjectRecord>,
): EvidenceNode[] {
  return [
    ...competency.employment_evidence.map((evidence) => {
      const record = employmentById.get(evidence.id);
      return {
        id: `employment-${evidence.id}`,
        type: "employment" as const,
        label: evidence.title ?? "Employment record",
        detail: evidence.organisation ?? "Employment",
        href: `/employment#employment-${evidence.id}`,
        period: record ? (formatPeriod(record) ?? undefined) : undefined,
        highlights: record
          ? splitPublishedLines(
              record.responsibilities_en,
              record.achievements_en,
            )
          : undefined,
      };
    }),
    ...competency.education_evidence.map((evidence) => {
      const record = educationById.get(evidence.id);
      return {
        id: `education-${evidence.id}`,
        type: "education" as const,
        label: evidence.title,
        detail: record
          ? getEducationCategoryLabel(record.category)
          : "Education",
        href: `/education#education-${evidence.id}`,
        period: record ? (formatDate(record.date) ?? undefined) : undefined,
        group: record?.group_label ?? undefined,
      };
    }),
    ...competency.project_evidence.map((evidence) => {
      const record = projectsById.get(evidence.id);
      return {
        id: `project-${evidence.id}`,
        type: "project" as const,
        label: evidence.title,
        detail: "Project case study",
        href: `/projects/${evidence.slug}?from=competency&competency=${encodeURIComponent(competency.slug)}`,
        summary: record?.summary_en ?? undefined,
        technologies: record?.technologies ?? undefined,
      };
    }),
  ];
}

function getEvidenceTypeLabel(type: EvidenceType): string {
  return type === "employment"
    ? "Employment"
    : type === "education"
      ? "Education"
      : "Project";
}

function getNodePosition(
  index: number,
  total: number,
): {
  left: string;
  top: string;
} {
  const angle = (index / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2;
  const radius = total > 0 ? 35 : 0;

  return {
    left: `${50 + Math.cos(angle) * radius}%`,
    top: `${50 + Math.sin(angle) * radius}%`,
  };
}

/** Present published competencies through category-first exploration. */
export function CompetencyExplorer({
  competencies,
  education,
  employment,
  projects,
}: CompetencyExplorerProps) {
  const categories = groupByCategory(competencies);
  const employmentById = new Map(
    employment.map((record) => [record.id, record]),
  );
  const educationById = new Map(education.map((record) => [record.id, record]));
  const projectsById = new Map(projects.map((record) => [record.id, record]));
  const initialCompetencySlug = new globalThis.URLSearchParams(
    globalThis.location.search,
  ).get("competency");
  const initialCompetency = categories
    .flatMap((category) => category.competencies)
    .find(({ slug }) => slug === initialCompetencySlug);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCompetency?.category ?? null,
  );
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialCompetency?.slug ?? null,
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(
    initialCompetency !== undefined,
  );
  const dialogRef = useRef<globalThis.HTMLDivElement | null>(null);
  const previousFocusRef = useRef<globalThis.HTMLElement | null>(null);
  const selectedGroup = categories.find(
    (category) => category.name === selectedCategory,
  );
  const selectedCompetency = selectedGroup?.competencies.find(
    ({ slug }) => slug === selectedSlug,
  );
  const evidenceNodes = selectedCompetency
    ? getEvidenceNodes(
        selectedCompetency,
        employmentById,
        educationById,
        projectsById,
      )
    : [];
  const visibleNodes = selectedGroup?.competencies ?? [];
  const fallbackConstellation = (
    <div
      aria-label={
        selectedCategory
          ? `${selectedCategory} competency network`
          : "Competency category network"
      }
      className="skills-constellation"
    >
      <svg
        aria-hidden="true"
        className="skills-constellation-lines"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {(selectedCategory ? visibleNodes : categories).map((node, index) => {
          const position = getNodePosition(
            index,
            selectedCategory ? visibleNodes.length : categories.length,
          );
          return (
            <line
              key={"id" in node ? node.id : node.name}
              x1="50"
              x2={parseFloat(position.left)}
              y1="50"
              y2={parseFloat(position.top)}
            />
          );
        })}
      </svg>
      {selectedCategory ? (
        <button
          aria-label="Return to all categories"
          className="skills-constellation-core focus-ring"
          onClick={resetToCategories}
          type="button"
        >
          {selectedCategory}
        </button>
      ) : (
        <div aria-hidden="true" className="skills-constellation-core">
          HH
        </div>
      )}
      {!selectedCategory &&
        categories.map((category, index) => {
          const position = getNodePosition(index, categories.length);
          return (
            <button
              aria-label={`Select ${category.name} category`}
              aria-pressed="false"
              className="skill-node skill-category-node"
              key={category.name}
              onClick={() => selectCategory(category)}
              style={position}
              type="button"
            >
              {category.name}
            </button>
          );
        })}
      {selectedCategory &&
        visibleNodes.map((competency, index) => {
          const position = getNodePosition(index, visibleNodes.length);
          return (
            <button
              aria-label={`Select ${competency.name_en} competency`}
              className="skill-node"
              key={competency.id}
              onClick={() => selectCompetency(competency)}
              style={position}
              type="button"
            >
              {competency.name_en}
            </button>
          );
        })}
    </div>
  );
  useEffect(() => {
    if (!isDetailsOpen) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    dialogRef.current?.focus();
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDetailsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableElements =
        dialogRef.current.querySelectorAll<globalThis.HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
      if (!focusableElements.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isDetailsOpen]);

  function selectCategory(category: CompetencyCategory) {
    setSelectedCategory(category.name);
    setSelectedSlug(null);
  }

  function selectCompetency(competency: CompetencyRecord) {
    previousFocusRef.current =
      document.activeElement as globalThis.HTMLElement | null;
    setSelectedSlug(competency.slug);
    setIsDetailsOpen(true);
  }

  function resetToCompetencies() {
    setSelectedSlug(null);
    setIsDetailsOpen(false);
  }

  function closeDetails() {
    setIsDetailsOpen(false);
  }

  function resetToCategories() {
    setSelectedCategory(null);
    resetToCompetencies();
  }

  return (
    <section
      id="competencies"
      aria-labelledby="competencies-heading"
      className="skills-explorer-shell scroll-mt-8"
    >
      <h2 id="competencies-heading" className="sr-only">
        Competencies
      </h2>
      {competencies.length === 0 ? (
        <p className="mt-6 text-[var(--color-muted)]">
          Competencies are not published yet.
        </p>
      ) : (
        <div className="skills-explorer mt-8">
          <SceneHost
            fallback={fallbackConstellation}
            label="Interactive competency constellation"
          >
            <LazyInteractiveCompetencyScene
              categories={categories}
              onSelectCategory={selectCategory}
              onSelectCompetency={selectCompetency}
              onResetToCategories={resetToCategories}
              selectedCategory={selectedCategory}
              visibleCompetencies={visibleNodes}
            />
          </SceneHost>
          {selectedCategory && (
            <div className="skills-explorer-controls">
              <button
                className="focus-ring skills-back-button"
                onClick={resetToCategories}
                type="button"
              >
                All categories
              </button>
            </div>
          )}
          {isDetailsOpen && selectedCompetency && (
            <div
              className="skills-modal-backdrop"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  closeDetails();
                }
              }}
              role="presentation"
            >
              <div
                aria-labelledby="selected-competency-heading"
                aria-modal="true"
                className="skills-modal"
                ref={dialogRef}
                role="dialog"
                tabIndex={-1}
              >
                <button
                  aria-label="Close competency details"
                  className="skills-modal-close focus-ring"
                  onClick={closeDetails}
                  type="button"
                >
                  ×
                </button>
                <p className="eyebrow">{selectedCompetency.category}</p>
                <h3 id="selected-competency-heading">
                  {selectedCompetency.name_en}
                </h3>
                {selectedCompetency.description_en && (
                  <p className="skills-modal-description">
                    {selectedCompetency.description_en}
                  </p>
                )}
                <div className="skills-modal-evidence">
                  <p className="eyebrow">Published evidence</p>
                  {evidenceNodes.length ? (
                    <ul>
                      {evidenceNodes.map((evidence) => (
                        <li key={evidence.id}>
                          <a
                            aria-label={`Open ${getEvidenceTypeLabel(evidence.type).toLowerCase()} record: ${evidence.label}`}
                            className="focus-ring"
                            href={evidence.href}
                          >
                            <span>{evidence.label}</span>
                            <small>
                              {getEvidenceTypeLabel(evidence.type)} ·{" "}
                              {evidence.detail}
                            </small>
                          </a>
                          {(evidence.period ||
                            evidence.group ||
                            evidence.summary ||
                            evidence.technologies ||
                            evidence.highlights?.length) && (
                            <div className="skills-modal-evidence-detail">
                              {evidence.period && <p>{evidence.period}</p>}
                              {evidence.group && <p>{evidence.group}</p>}
                              {evidence.summary && <p>{evidence.summary}</p>}
                              {evidence.technologies && (
                                <p>{evidence.technologies}</p>
                              )}
                              {evidence.highlights?.map((highlight) => (
                                <p key={highlight}>{highlight}</p>
                              ))}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No published evidence is available yet.</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
