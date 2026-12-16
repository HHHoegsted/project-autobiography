import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectPortfolio } from "./ProjectPortfolio";

const project = {
  id: "project-1",
  slug: "project-autobiography",
  title_da: "Projekt Autobiografi",
  title_en: "Project Autobiography",
  summary_da: null,
  summary_en: "A professional portfolio.",
  problem_da: null,
  problem_en: null,
  solution_da: null,
  solution_en: null,
  outcomes_da: null,
  outcomes_en: null,
  architecture_da: null,
  architecture_en: null,
  challenges_da: null,
  challenges_en: null,
  lessons_learned_da: null,
  lessons_learned_en: null,
  technologies: "React, FastAPI",
  repository_url: null,
  display_order: 1,
};

describe("ProjectPortfolio", () => {
  it("presents published projects as navigable case studies", () => {
    render(<ProjectPortfolio projects={[project]} />);

    expect(
      screen.getByRole("heading", { name: "Selected work" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1 project")).toBeInTheDocument();
    expect(screen.getByText(project.summary_en)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Read the case study" }),
    ).toHaveAttribute("href", `/projects/${project.slug}`);
  });

  it("communicates when no projects are published", () => {
    render(<ProjectPortfolio projects={[]} />);

    expect(
      screen.getByText("Projects are not published yet."),
    ).toBeInTheDocument();
    expect(screen.getByText("0 projects", { exact: true })).toBeInTheDocument();
  });
});
