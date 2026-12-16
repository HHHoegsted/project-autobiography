import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fetchProject } from "../../api/resume";
import { ProjectPage } from "./ProjectPage";

vi.mock("../../api/resume");

const project = {
  id: "project-1",
  slug: "project-autobiography",
  title_da: "Projekt Autobiografi",
  title_en: "Project Autobiography",
  summary_da: null,
  summary_en: "A professional portfolio.",
  problem_da: null,
  problem_en: "Visitors need evidence of engineering work.",
  solution_da: null,
  solution_en: "A publication-controlled portfolio.",
  outcomes_da: null,
  outcomes_en: "A clear recruiter journey.",
  architecture_da: null,
  architecture_en: "A shared publication-controlled API.",
  challenges_da: null,
  challenges_en: "Keeping draft evidence private.",
  lessons_learned_da: null,
  lessons_learned_en: "Publication rules belong in the backend.",
  technologies: "React, FastAPI",
  repository_url: "https://example.test/project",
  display_order: 1,
};

describe("ProjectPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a published case study and return navigation", async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);

    render(<ProjectPage slug={project.slug} />);

    expect(
      await screen.findByRole("heading", { name: project.title_en }),
    ).toBeInTheDocument();
    expect(screen.getByText(project.problem_en)).toBeInTheDocument();
    expect(screen.getByText(project.solution_en)).toBeInTheDocument();
    expect(screen.getByText(project.outcomes_en)).toBeInTheDocument();
    expect(screen.getByText(project.architecture_en)).toBeInTheDocument();
    expect(screen.getByText(project.challenges_en)).toBeInTheDocument();
    expect(screen.getByText(project.lessons_learned_en)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to projects" }),
    ).toHaveAttribute("href", "/projects#projects");
    expect(
      screen.getByRole("link", { name: "View public repository" }),
    ).toHaveAttribute("href", project.repository_url);
    expect(screen.getByRole("link", { name: "Architecture" })).toHaveAttribute(
      "href",
      "#architecture",
    );
  });

  it("does not present a draft or missing project as public content", async () => {
    vi.mocked(fetchProject).mockRejectedValue(new Error("Project not found"));

    render(<ProjectPage slug="draft-project" />);

    expect(
      await screen.findByText("This project case study is not available."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Project Autobiography" }),
    ).not.toBeInTheDocument();
  });

  it("returns to the originating competency when provided", async () => {
    vi.mocked(fetchProject).mockResolvedValue(project);
    globalThis.history.pushState(
      {},
      "",
      "/projects/project-autobiography?from=competency&competency=python",
    );

    render(<ProjectPage slug={project.slug} />);

    expect(
      await screen.findByRole("link", { name: "Back to competency evidence" }),
    ).toHaveAttribute("href", "/competencies?competency=python");
  });
});
