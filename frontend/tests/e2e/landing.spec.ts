import { expect, test } from "@playwright/test";

test("renders the accessible landing page and live status", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Project Autobiography",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Backend and database are connected."),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Primary navigation" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Education" })).toHaveAttribute(
    "href",
    "#education",
  );
  await expect(page.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "#about",
  );
  await expect(page.getByRole("link", { name: "Employment" })).toHaveAttribute(
    "href",
    "#employment",
  );
  await expect(page.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "#projects",
  );
  await expect(page.getByRole("link", { name: "Contact" })).toHaveAttribute(
    "href",
    "#contact",
  );
  await page.getByRole("link", { name: "Contact" }).focus();
  await expect(page.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.getByRole("link", { name: "Contact" }).press("Enter");
  await expect(page.locator("#contact")).toBeVisible();
});

test("opens a published project case study from its public route", async ({
  page,
}) => {
  await page.route(
    "**/api/v1/resume/projects/project-autobiography",
    async (route) => {
      await route.fulfill({
        json: {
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
        },
      });
    },
  );

  await page.goto("/projects/project-autobiography");
  await expect(
    page.getByRole("heading", { name: "Project Autobiography" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Problem" })).toBeVisible();
  await expect(
    page.getByText("Visitors need evidence of engineering work."),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Architecture" }),
  ).toBeVisible();
  await expect(
    page.getByText("Publication rules belong in the backend."),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to projects" }),
  ).toHaveAttribute("href", "/projects#projects");
});

test("exposes the protected administration login surface", async ({ page }) => {
  await page.goto("/admin/");
  await expect(
    page.getByRole("heading", { name: "Administration" }),
  ).toBeVisible();
  await expect(page.getByLabel("Username")).toHaveValue("admin");
  await expect(page.getByLabel("Password")).toBeVisible();
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toHaveText("Password is required.");
});

test("allows an authenticated administrator to edit employment", async ({
  page,
}) => {
  const employment = {
    id: "employment-1",
    title: "Existing role",
    organisation: "Existing organisation",
    start_date: "2020-01-01",
    start_date_precision: "DAY",
    end_date: null,
    end_date_precision: "UNKNOWN",
    seniority_date: null,
    probation_end_date: null,
    display_order: 10,
    publication_status: "DRAFT",
    source_document_reference: "source.pdf",
  };
  const education = {
    id: "education-1",
    title: "Laborant",
    category: "EDUCATION",
    group_label: null,
    date_value: "2006-08-01",
    date_precision: "MONTH",
    period_start: "2006-02-01",
    period_end: "2006-05-31",
    display_order: 1,
    publication_status: "DRAFT",
    source_document_reference: "certificate.pdf",
  };

  await page.route("**/api/v1/admin/login", async (route) => {
    await route.fulfill({ json: { status: "authenticated" } });
  });
  await page.route("**/api/v1/admin/content", async (route) => {
    await route.fulfill({
      json: {
        profile: {
          display_name: null,
          professional_title: null,
          summary_da: null,
          summary_en: null,
          about_da: null,
          about_en: null,
          email: null,
          location: null,
          publication_status: "DRAFT",
        },
        links: [],
      },
    });
  });
  await page.route("**/api/v1/admin/employment", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ json: { items: [employment] } });
      return;
    }
    await route.fulfill({
      status: 201,
      json: { ...employment, title: "Senior Developer" },
    });
  });
  await page.route("**/api/v1/admin/employment/*", async (route) => {
    await route.fulfill({
      json: { ...employment, title: "Senior Developer" },
    });
  });
  await page.route("**/api/v1/admin/education", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ json: { items: [education] } });
      return;
    }
    await route.fulfill({
      status: 201,
      json: { ...education, title: "Updated education" },
    });
  });
  await page.route("**/api/v1/admin/education/*", async (route) => {
    await route.fulfill({
      json: { ...education, title: "Updated education" },
    });
  });

  await page.goto("/admin/");
  await page.getByLabel("Password").fill("correct horse");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(
    page.getByRole("legend", { name: "Employment history" }),
  ).toBeVisible();
  await expect(page.getByRole("legend", { name: "Profile" })).toBeVisible();
  await expect(page.getByRole("legend", { name: "Education" })).toBeVisible();
  await expect(
    page.getByRole("legend", { name: "Professional links" }),
  ).toBeVisible();
  await page.getByLabel("Employment 1 title").fill("Senior Developer");
  await page.getByRole("button", { name: "Save employment" }).click();
  await expect(page.getByRole("status")).toHaveText("Employment record saved.");
});

for (const viewport of [
  { name: "desktop", width: 1280, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test(`shows published education and employment on ${viewport.name}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Education" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Employment" }),
    ).toBeVisible();
    await expect(page.getByText("Laborant")).toBeVisible();
    await expect(page.getByText("Digital Udvikler")).toBeVisible();
    await expect(
      page.getByText("2013-10-21 – Ongoing (end date unknown)"),
    ).toBeVisible();
    await expect(
      page.getByText("2021-08-02 – Ongoing (end date unknown)"),
    ).toBeVisible();
    await expect(
      page.getByText(/Ansættelsesbrev|seniority|probation/i),
    ).toHaveCount(0);
    await expect(page.locator("main")).toBeVisible();
  });
}
