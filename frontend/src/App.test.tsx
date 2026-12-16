import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { fetchHealth } from "./api/health";
import {
  fetchCompetencies,
  fetchEducation,
  fetchEmployment,
  fetchProfile,
  fetchProjects,
} from "./api/resume";
import {
  formatEducationPeriod,
  formatEmploymentPeriod,
  formatResumeDate,
} from "./format";

vi.mock("./api/health");
vi.mock("./api/resume");

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(fetchCompetencies).mockResolvedValue([]);
  vi.mocked(fetchProjects).mockResolvedValue([]);
});

describe("formatResumeDate", () => {
  it("renders a day without changing the exact API value", () => {
    expect(formatResumeDate({ value: "2021-08-02", precision: "DAY" })).toBe(
      "2021-08-02",
    );
  });

  it("renders only year and month for month precision", () => {
    expect(formatResumeDate({ value: "2019-10-30", precision: "MONTH" })).toBe(
      "2019-10",
    );
  });

  it("renders only the year for year precision", () => {
    expect(formatResumeDate({ value: "2006-08-01", precision: "YEAR" })).toBe(
      "2006",
    );
  });

  it("uses an explicit label for unknown or absent dates", () => {
    expect(formatResumeDate({ value: null, precision: "UNKNOWN" })).toBe(
      "Date unknown",
    );
    expect(
      formatResumeDate({ value: "2020-01-01", precision: "UNKNOWN" }),
    ).toBe("Date unknown");
  });
});

describe("formatEmploymentPeriod", () => {
  it("renders a closed period using each endpoint's truthful precision", () => {
    expect(
      formatEmploymentPeriod(
        { value: "2013-10-21", precision: "DAY" },
        { value: "2016-05-01", precision: "MONTH" },
      ),
    ).toBe("2013-10-21 – 2016-05");
  });

  describe("formatEducationPeriod", () => {
    it("renders a provided period using the record precision", () => {
      expect(
        formatEducationPeriod({
          date: { value: "2006-08-01", precision: "MONTH" },
          period_start: "2006-02-01",
          period_end: "2006-05-31",
        }),
      ).toBe("Period: 2006-02 – 2006-05");
    });

    it("omits an absent period instead of duplicating the primary date", () => {
      expect(
        formatEducationPeriod({
          date: { value: "2019-10-30", precision: "DAY" },
          period_start: null,
          period_end: null,
        }),
      ).toBeNull();
    });

    it("labels a partial period endpoint as unknown", () => {
      expect(
        formatEducationPeriod({
          date: { value: "2019-10-30", precision: "DAY" },
          period_start: "2019-10-01",
          period_end: null,
        }),
      ).toBe("Period: 2019-10-01 – Date unknown");
    });
  });

  it("labels an absent end date as ongoing instead of inventing one", () => {
    expect(
      formatEmploymentPeriod(
        { value: "2021-08-02", precision: "DAY" },
        { value: null, precision: "UNKNOWN" },
      ),
    ).toBe("2021-08-02 – Ongoing (end date unknown)");
  });

  it("labels an unknown-precision end date as ongoing", () => {
    expect(
      formatEmploymentPeriod(
        { value: "2021-08-02", precision: "DAY" },
        { value: "2021-12-31", precision: "UNKNOWN" },
      ),
    ).toBe("2021-08-02 – Ongoing (end date unknown)");
  });
});

describe("App", () => {
  it("shows a healthy backend status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }),
    );
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    render(<App />);
    await waitFor(() =>
      expect(
        screen.getByText("Backend and database are connected."),
      ).toBeInTheDocument(),
    );
    expect(
      screen.getByText("Backend and database are connected."),
    ).toHaveTextContent("Backend and database are connected.");
  });

  it("shows an error when the health check fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    vi.mocked(fetchHealth).mockRejectedValue(new Error("offline"));
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    render(<App />);
    await waitFor(() =>
      expect(
        screen.getByText("The backend health check is unavailable."),
      ).toBeInTheDocument(),
    );
    expect(
      screen.getByText("The backend health check is unavailable."),
    ).toHaveTextContent("The backend health check is unavailable.");
  });

  it("shows the unpublished state when no records are public", async () => {
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    render(<App />);
    expect(
      await screen.findByText("Education records are not published yet."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Employment records are not published yet."),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Contact details and professional profile links will appear here when they are explicitly approved for publication.",
      ),
    ).toBeInTheDocument();
  });

  it("shows a résumé content error", async () => {
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockRejectedValue(new Error("offline"));
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    render(<App />);
    expect(
      await screen.findAllByText("Résumé content is temporarily unavailable."),
    ).toHaveLength(2);
  });

  it("renders published education and employment records", async () => {
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockResolvedValue([
      {
        id: "education-1",
        title: "Laborant",
        description_da: "Laboratorietræning og praktisk naturvidenskab.",
        description_en: "Laboratory training and practical science.",
        category: "EDUCATION",
        group_label: null,
        date: { value: "2006-08-01", precision: "MONTH" },
        period_start: "2006-02-01",
        period_end: "2006-05-31",
        display_order: 1,
      },
      {
        id: "education-2",
        title: "Systemudvikling",
        description_da: null,
        description_en: null,
        category: "MODULE",
        group_label: "Akademiuddannelse i IT",
        date: { value: "2019-10-30", precision: "DAY" },
        period_start: null,
        period_end: null,
        display_order: 2,
      },
      {
        id: "education-3",
        title: "Databaser",
        description_da: "Databasedesign og relationel datamodellering.",
        description_en: "Database design and relational data modelling.",
        category: "MODULE",
        group_label: "Akademiuddannelse i IT",
        date: { value: "2018-06-14", precision: "DAY" },
        period_start: null,
        period_end: null,
        display_order: 3,
      },
    ]);
    vi.mocked(fetchEmployment).mockResolvedValue([
      {
        id: "employment-1",
        title: "Digital Udvikler",
        organisation: "Dagbladet Børsen A/S",
        responsibilities_da: null,
        responsibilities_en: "Build reliable services\nSupport colleagues",
        achievements_da: null,
        achievements_en: "Reduced manual work",
        start_date: { value: "2021-08-02", precision: "DAY" },
        end_date: { value: null, precision: "UNKNOWN" },
        display_order: 1,
      },
      {
        id: "employment-2",
        title: "Earlier role",
        organisation: "Earlier organisation",
        responsibilities_da: null,
        responsibilities_en: null,
        achievements_da: null,
        achievements_en: null,
        start_date: { value: "2013-10-21", precision: "DAY" },
        end_date: { value: "2016-05-01", precision: "MONTH" },
        display_order: 2,
      },
    ]);
    vi.mocked(fetchCompetencies).mockResolvedValue([
      {
        id: "competency-1",
        slug: "python",
        name_da: "Python",
        name_en: "Python",
        description_da: null,
        description_en: "Reliable automation",
        category: "Technical",
        display_order: 1,
        employment_evidence: [
          {
            id: "employment-1",
            title: "Digital Udvikler",
            organisation: "Dagbladet Børsen A/S",
          },
        ],
        education_evidence: [],
        project_evidence: [
          {
            id: "project-1",
            slug: "project-autobiography",
            title: "Project Autobiography",
          },
        ],
      },
    ]);
    vi.mocked(fetchProjects).mockResolvedValue([
      {
        id: "project-1",
        slug: "project-autobiography",
        title_da: "Projekt Autobiografi",
        title_en: "Project Autobiography",
        summary_da: null,
        summary_en: "A publication-controlled portfolio.",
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
      },
    ]);
    vi.mocked(fetchProfile).mockResolvedValue({
      profile: {
        display_name: "Approved name",
        professional_title: "Approved title",
        summary_da: null,
        summary_en: "Approved summary",
        about_da: null,
        about_en: "Approved personal introduction",
        email: "hello@example.test",
        location: "Helsingør",
      },
      links: [
        {
          id: "profile-link-1",
          label: "Professional profile",
          url: "https://example.test/profile",
          display_order: 1,
        },
      ],
    });

    render(<App />);

    const educationSection = screen.getByRole("region", { name: "Education" });
    const employmentSection = screen.getByRole("region", {
      name: "Employment",
    });
    expect(
      await within(educationSection).findByText("Laborant"),
    ).toBeInTheDocument();
    expect(
      within(educationSection).getByText("Education · 2006-08"),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Akademiuddannelse i IT")).toHaveLength(2);
    expect(
      within(educationSection).getByText("Systemudvikling"),
    ).toBeInTheDocument();
    expect(
      within(educationSection).getByText(
        "Laboratory training and practical science.",
      ),
    ).toBeInTheDocument();
    expect(
      within(educationSection).getByText(
        "Database design and relational data modelling.",
      ),
    ).toBeInTheDocument();
    expect(within(educationSection).getByText("Databaser")).toBeInTheDocument();
    expect(
      within(educationSection).getByText("Module · 2019-10-30"),
    ).toBeInTheDocument();
    expect(
      within(educationSection).getByText("Period: 2006-02 – 2006-05"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Period: 2019/)).not.toBeInTheDocument();
    expect(
      within(employmentSection).getByText("Digital Udvikler"),
    ).toBeInTheDocument();
    const competencySection = screen.getByRole("region", {
      name: "Competencies",
    });
    fireEvent.click(
      within(competencySection).getByRole("button", {
        name: "Select Technical category",
      }),
    );
    fireEvent.click(
      within(competencySection).getByRole("button", {
        name: "Select Python competency",
      }),
    );
    expect(
      within(competencySection).getByRole("heading", { name: "Python" }),
    ).toBeInTheDocument();
    expect(
      within(competencySection).getByText("Reliable automation"),
    ).toBeInTheDocument();
    expect(
      within(competencySection).getByRole("link", {
        name: "Open employment record: Digital Udvikler",
      }),
    ).toHaveAttribute("href", "/employment#employment-employment-1");
    expect(
      within(competencySection).getByText("2021-08-02 – Ongoing"),
    ).toBeInTheDocument();
    expect(
      within(competencySection).getByText("Build reliable services"),
    ).toBeInTheDocument();
    expect(
      within(competencySection).getByRole("link", {
        name: "Open project record: Project Autobiography",
      }),
    ).toHaveAttribute(
      "href",
      "/projects/project-autobiography?from=competency&competency=python",
    );
    expect(
      within(competencySection).getByText(
        "A publication-controlled portfolio.",
      ),
    ).toBeInTheDocument();
    expect(
      within(competencySection).getByText("React, FastAPI"),
    ).toBeInTheDocument();
    const employmentDetails = within(employmentSection)
      .getByText("Digital Udvikler")
      .closest("details");
    expect(employmentDetails).not.toHaveAttribute("open");
    fireEvent.click(within(employmentSection).getByText("Digital Udvikler"));
    expect(employmentDetails).toHaveAttribute("open");
    expect(
      within(employmentSection).getByText("Responsibilities"),
    ).toBeInTheDocument();
    expect(
      within(employmentSection).getByText("Build reliable services"),
    ).toBeInTheDocument();
    expect(
      within(employmentSection).getByText("Achievements"),
    ).toBeInTheDocument();
    expect(
      within(employmentSection).getByText("Reduced manual work"),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Link to this entry" })[0],
    ).toHaveAttribute("href", "#employment-employment-1");
    expect(screen.getByText("Approved title")).toBeInTheDocument();
    expect(screen.getByText("Approved summary")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Approved name" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Approved personal introduction"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("hello@example.test · Helsingør"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Professional profile" }),
    ).toHaveAttribute("href", "https://example.test/profile");
    expect(
      within(employmentSection).getByText(/Dagbladet Børsen A\/S/),
    ).toBeInTheDocument();
    expect(
      within(employmentSection).getByText(
        /2021-08-02 – Ongoing \(end date unknown\)/,
      ),
    ).toBeInTheDocument();
    expect(
      within(employmentSection).getByText(/2013-10-21 – 2016-05/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Employment timeline" }),
    ).toBeInTheDocument();
    const careerTimeline = screen.getByRole("list", {
      name: "Career timeline",
    });
    expect(within(careerTimeline).getAllByText("Laborant")).toHaveLength(2);
    expect(
      within(careerTimeline).getByText("Akademiuddannelse i IT"),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "Link to this milestone" })[0],
    ).toHaveAttribute("href", "#education-education-1");
    expect(careerTimeline.textContent?.indexOf("Laborant")).toBeLessThan(
      careerTimeline.textContent?.indexOf("Digital Udvikler") ?? 0,
    );
    expect(
      screen.queryByText("Education records are not published yet."),
    ).not.toBeInTheDocument();
  });

  it("provides conventional navigation to the résumé sections", async () => {
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);

    render(<App />);
    await screen.findByText("Education records are not published yet.");

    expect(
      screen.getByRole("navigation", { name: "Primary navigation" }),
    ).toHaveAttribute("aria-label", "Primary navigation");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(
      screen.getByRole("img", { name: "Hans-Henrik Høgsted" }),
    ).toHaveAttribute("src", "/hh-monogram.svg");
    expect(screen.getByRole("link", { name: "Education" })).toHaveAttribute(
      "href",
      "#education",
    );
    expect(screen.getByRole("link", { name: "Employment" })).toHaveAttribute(
      "href",
      "#employment",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "#projects",
    );
    expect(document.getElementById("profile")).toBeInTheDocument();
    expect(document.getElementById("about")).toBeInTheDocument();
    expect(document.getElementById("education")).toBeInTheDocument();
    expect(document.getElementById("employment")).toBeInTheDocument();
    expect(document.getElementById("contact")).toBeInTheDocument();
  });

  it("shows a clear unpublished profile state", async () => {
    vi.mocked(fetchHealth).mockResolvedValue({
      status: "healthy",
      database: "connected",
    });
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    vi.mocked(fetchProfile).mockResolvedValue({ profile: null, links: [] });

    render(<App />);

    expect(
      await screen.findByText("Profile information is not published yet."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("About information is not published yet."),
    ).toBeInTheDocument();
  });
});
