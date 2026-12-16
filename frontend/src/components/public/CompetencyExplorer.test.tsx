import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CompetencyExplorer } from "./CompetencyExplorer";

const competencies = [
  {
    id: "competency-1",
    slug: "python",
    name_da: "Python",
    name_en: "Python",
    description_da: null,
    description_en: "Reliable automation",
    category: "Programming",
    display_order: 1,
    employment_evidence: [
      {
        id: "employment-1",
        title: "Digital Developer",
        organisation: "Example organisation",
      },
    ],
    education_evidence: [],
    project_evidence: [],
  },
  {
    id: "competency-2",
    slug: "mqtt",
    name_da: "MQTT",
    name_en: "MQTT",
    description_da: null,
    description_en: "Connected systems",
    category: "Programming",
    display_order: 2,
    employment_evidence: [],
    education_evidence: [],
    project_evidence: [
      {
        id: "project-1",
        slug: "monitor",
        title: "Infrastructure Monitor",
      },
    ],
  },
];

describe("CompetencyExplorer", () => {
  it("keeps a single competency clear of the category center", () => {
    render(
      <CompetencyExplorer
        competencies={[{ ...competencies[0], category: "Communication" }]}
        education={[]}
        employment={[]}
        projects={[]}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Select Communication category",
      }),
    );

    expect(
      screen.getByRole("button", { name: "Select Python competency" }),
    ).toHaveStyle({ left: "50%", top: "15%" });
  });

  it("selects a competency and exposes its published evidence", () => {
    render(
      <CompetencyExplorer
        competencies={competencies}
        education={[]}
        employment={[]}
        projects={[]}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Competencies" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Select Programming category" }),
    ).toBeInTheDocument();
    expect(
      document.querySelector(".skills-constellation-lines"),
    ).toHaveAttribute("preserveAspectRatio", "none");

    fireEvent.click(
      screen.getByRole("button", { name: "Select Programming category" }),
    );

    expect(
      screen.getByRole("button", { name: "Select Python competency" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Select MQTT competency" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Return to all categories" }),
    ).toHaveTextContent("Programming");

    fireEvent.click(
      screen.getByRole("button", { name: "Select MQTT competency" }),
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      within(screen.getByRole("dialog")).getByRole("heading", { name: "MQTT" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Connected systems")).toBeInTheDocument();
    expect(
      within(screen.getByRole("dialog")).getByText(/Project case study/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "Open project record: Infrastructure Monitor",
      }),
    ).toHaveAttribute(
      "href",
      "/projects/monitor?from=competency&competency=mqtt",
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Close competency details" }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Select MQTT competency" }),
    ).toBeInTheDocument();
  });

  it("uses destination links and restores focus when closing evidence", () => {
    render(
      <CompetencyExplorer
        competencies={[competencies[0]]}
        education={[]}
        employment={[]}
        projects={[]}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Select Programming category" }),
    );
    const competencyButton = screen.getByRole("button", {
      name: "Select Python competency",
    });
    competencyButton.focus();
    fireEvent.click(competencyButton);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute(
      "aria-labelledby",
      "selected-competency-heading",
    );
    expect(
      within(dialog).getByRole("link", {
        name: "Open employment record: Digital Developer",
      }),
    ).toHaveAttribute("href", "/employment#employment-employment-1");

    fireEvent.click(
      within(dialog).getByRole("button", { name: "Close competency details" }),
    );

    expect(document.activeElement).toBe(competencyButton);
  });
});
