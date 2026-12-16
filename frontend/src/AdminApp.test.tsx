import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminApp from "./AdminApp";
import {
  fetchAdminCompetencies,
  fetchAdminContent,
  fetchAdminContentReadiness,
  fetchAdminPreview,
  fetchAdminEducation,
  fetchAdminEmployment,
  fetchAdminProjects,
  loginAdmin,
  saveAdminContent,
  updateAdminCompetency,
  updateAdminEducation,
  updateAdminEmployment,
  updateAdminProject,
} from "./api/admin";

vi.mock("./api/admin", () => ({
  createAdminEducation: vi.fn(),
  createAdminCompetency: vi.fn(),
  createAdminEmployment: vi.fn(),
  deleteAdminCompetency: vi.fn(),
  deleteAdminEducation: vi.fn(),
  deleteAdminEmployment: vi.fn(),
  fetchAdminContent: vi.fn(),
  fetchAdminContentReadiness: vi.fn(),
  fetchAdminPreview: vi.fn(),
  fetchAdminCompetencies: vi.fn(),
  fetchAdminEducation: vi.fn(),
  fetchAdminEmployment: vi.fn(),
  fetchAdminProjects: vi.fn(),
  loginAdmin: vi.fn(),
  logoutAdmin: vi.fn(),
  saveAdminContent: vi.fn(),
  updateAdminEducation: vi.fn(),
  updateAdminCompetency: vi.fn(),
  updateAdminEmployment: vi.fn(),
  updateAdminProject: vi.fn(),
}));

const profileContent = {
  profile: {
    display_name: "Approved name",
    professional_title: "Approved title",
    summary_da: "",
    summary_en: "",
    about_da: "",
    about_en: "",
    email: "hello@example.test",
    location: "Helsingør",
    publication_status: "DRAFT" as const,
  },
  links: [],
};

const education = {
  id: "education-1",
  title: "Laborant",
  description_da: null,
  description_en: null,
  category: "EDUCATION" as const,
  group_label: null,
  date_value: "2006-08-01",
  date_precision: "MONTH" as const,
  period_start: "2006-02-01",
  period_end: "2006-05-31",
  display_order: 1,
  publication_status: "DRAFT" as const,
  source_document_reference: "certificate.pdf",
};

const employment = {
  id: "employment-1",
  title: "Digital Udvikler",
  organisation: "Dagbladet Børsen A/S",
  start_date: "2021-08-02",
  start_date_precision: "DAY" as const,
  end_date: null,
  end_date_precision: "UNKNOWN" as const,
  seniority_date: null,
  probation_end_date: null,
  responsibilities_da: "",
  responsibilities_en: "Build reliable services",
  achievements_da: "",
  achievements_en: "Reduced manual work",
  display_order: 1,
  publication_status: "DRAFT" as const,
  source_document_reference: "employment.pdf",
};

const competency = {
  id: "competency-1",
  slug: "python",
  name_da: "Python",
  name_en: "Python",
  description_da: "",
  description_en: "Reliable automation",
  category: "Technical",
  display_order: 1,
  publication_status: "DRAFT" as const,
  employment_ids: ["employment-1"],
  education_ids: ["education-1"],
  project_ids: [],
};

const project = {
  id: "project-1",
  slug: "project-autobiography",
  title_da: "Projekt Autobiografi",
  title_en: "Project Autobiography",
  summary_da: "",
  summary_en: "A professional portfolio.",
  problem_da: "",
  problem_en: "",
  solution_da: "",
  solution_en: "",
  outcomes_da: "",
  outcomes_en: "",
  architecture_da: "",
  architecture_en: "",
  challenges_da: "",
  challenges_en: "",
  lessons_learned_da: "",
  lessons_learned_en: "",
  technologies: "React",
  repository_url: null,
  display_order: 1,
  publication_status: "DRAFT" as const,
};

describe("AdminApp", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    globalThis.history.replaceState({}, "", "/admin/profile");
    vi.mocked(loginAdmin).mockResolvedValue(undefined);
    vi.mocked(fetchAdminContent).mockResolvedValue(profileContent);
    vi.mocked(fetchAdminCompetencies).mockResolvedValue([competency]);
    vi.mocked(fetchAdminEducation).mockResolvedValue([education]);
    vi.mocked(fetchAdminEmployment).mockResolvedValue([employment]);
    vi.mocked(fetchAdminProjects).mockResolvedValue([project]);
    vi.mocked(fetchAdminContentReadiness).mockResolvedValue([
      {
        id: "project-1",
        record_type: "project",
        label: "Project Autobiography",
        publication_status: "DRAFT",
        missing_fields: ["summary_da"],
        source_document_reference: null,
        preview_path: "/admin/preview/project/project-1",
      },
    ]);
    vi.mocked(fetchAdminPreview).mockResolvedValue({
      id: "project-1",
      record_type: "project",
      content: { title_en: "Project Autobiography" },
    });
    vi.mocked(saveAdminContent).mockResolvedValue(profileContent);
    vi.mocked(updateAdminEducation).mockResolvedValue(education);
    vi.mocked(updateAdminEmployment).mockResolvedValue(employment);
    vi.mocked(updateAdminCompetency).mockResolvedValue(competency);
    vi.mocked(updateAdminProject).mockResolvedValue(project);
  });

  it("authenticates and exposes route-based editors", async () => {
    const user = userEvent.setup();
    render(<AdminApp />);

    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(
      await screen.findByRole("heading", { name: "Administration" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Administration sections" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Profile", current: "page" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.clear(screen.getByLabelText("Display name"));
    await user.type(screen.getByLabelText("Display name"), "Updated name");
    await user.click(screen.getByRole("button", { name: "Save profile" }));
    expect(saveAdminContent).toHaveBeenCalledWith(
      expect.objectContaining({
        profile: expect.objectContaining({ display_name: "Updated name" }),
      }),
    );

    await user.click(screen.getByRole("link", { name: "Education" }));
    expect(document.location.pathname).toBe("/admin/education");
    expect(
      screen.getByRole("group", { name: "Education" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("group", { name: "Professional links" }),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "Edit" }));

    await user.clear(screen.getByLabelText("Education 1 title"));
    await user.type(
      screen.getByLabelText("Education 1 title"),
      "Updated education",
    );
    await user.type(
      screen.getByLabelText("Education 1 Description (Danish)"),
      "Praktisk laboratorieuddannelse.",
    );
    await user.type(
      screen.getByLabelText("Education 1 Description (English)"),
      "A practical laboratory education.",
    );
    await user.click(screen.getByRole("button", { name: "Save education" }));
    expect(updateAdminEducation).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "education-1",
        title: "Updated education",
        description_da: "Praktisk laboratorieuddannelse.",
        description_en: "A practical laboratory education.",
      }),
    );

    await user.click(screen.getByRole("link", { name: "Employment" }));
    expect(screen.getByText("Employment history")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.clear(
      screen.getByLabelText("Employment 1 Responsibilities (English)"),
    );
    await user.type(
      screen.getByLabelText("Employment 1 Responsibilities (English)"),
      "Updated responsibility",
    );
    await user.click(screen.getByRole("button", { name: "Save employment" }));
    expect(updateAdminEmployment).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "employment-1",
        responsibilities_en: "Updated responsibility",
      }),
    );

    await user.click(screen.getByRole("link", { name: "Competencies" }));
    expect(
      screen.getByRole("group", { name: "Competencies" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.clear(screen.getByLabelText("Competency 1 Name (English)"));
    await user.type(
      screen.getByLabelText("Competency 1 Name (English)"),
      "Updated Python",
    );
    expect(screen.getByText("Project evidence")).toBeInTheDocument();
    await user.click(screen.getByLabelText("Project Autobiography"));
    await user.click(screen.getByRole("button", { name: "Save competency" }));
    expect(updateAdminCompetency).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "competency-1",
        name_en: "Updated Python",
        project_ids: ["project-1"],
      }),
    );

    await user.click(screen.getByRole("link", { name: "Projects" }));
    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.type(
      screen.getByLabelText("Project 1 Architecture (English)"),
      "A publication-controlled architecture",
    );
    await user.click(screen.getByRole("button", { name: "Save project" }));
    expect(updateAdminProject).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "project-1",
        architecture_en: "A publication-controlled architecture",
      }),
    );

    await user.click(screen.getByRole("link", { name: "Content readiness" }));
    expect(
      await screen.findByRole("heading", { name: "Content readiness" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Missing: summary_da")).toBeInTheDocument();
    await user.click(
      screen.getByRole("link", { name: "Preview public response" }),
    );
    expect(
      await screen.findByRole("heading", { name: "Public response preview" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/"title_en": "Project Autobiography"/),
    ).toBeInTheDocument();
  });

  it("surfaces profile save errors", async () => {
    const user = userEvent.setup();
    vi.mocked(saveAdminContent).mockRejectedValueOnce(
      new Error("Profile save failed"),
    );
    render(<AdminApp />);

    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await screen.findByRole("heading", { name: "Administration" });
    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.click(screen.getByRole("button", { name: "Save profile" }));

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Profile save failed",
      ),
    );
  });
});
