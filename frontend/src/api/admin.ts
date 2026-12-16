/** Editable profile content exposed to an authenticated administrator. */
export type AdminProfile = {
  display_name: string | null;
  professional_title: string | null;
  summary_da: string | null;
  summary_en: string | null;
  about_da: string | null;
  about_en: string | null;
  email: string | null;
  location: string | null;
  publication_status: "DRAFT" | "PUBLISHED";
};

/** Editable professional profile link. */
export type AdminLink = {
  id?: string;
  label: string;
  url: string;
  display_order: number;
  publication_status: "DRAFT" | "PUBLISHED";
};

/** Complete editable administrator content. */
export type AdminContent = {
  profile: AdminProfile;
  links: AdminLink[];
};

/** Editable employment record exposed to an authenticated administrator. */
export type AdminEmployment = {
  id?: string;
  title: string;
  organisation: string | null;
  start_date: string | null;
  start_date_precision: "DAY" | "MONTH" | "YEAR" | "UNKNOWN";
  end_date: string | null;
  end_date_precision: "DAY" | "MONTH" | "YEAR" | "UNKNOWN";
  seniority_date: string | null;
  probation_end_date: string | null;
  responsibilities_da: string | null;
  responsibilities_en: string | null;
  achievements_da: string | null;
  achievements_en: string | null;
  display_order: number;
  publication_status: "DRAFT" | "PUBLISHED";
  source_document_reference: string | null;
};

/** Editable education record exposed to an administrator. */
export type AdminEducation = {
  id?: string;
  title: string;
  description_da: string | null;
  description_en: string | null;
  category: "EDUCATION" | "MODULE" | "COURSE";
  group_label: string | null;
  date_value: string | null;
  date_precision: "DAY" | "MONTH" | "YEAR" | "UNKNOWN";
  period_start: string | null;
  period_end: string | null;
  display_order: number;
  publication_status: "DRAFT" | "PUBLISHED";
  source_document_reference: string | null;
};

/** Editable competency and selected evidence relationships. */
export type AdminCompetency = {
  id?: string;
  slug: string;
  name_da: string;
  name_en: string;
  description_da: string | null;
  description_en: string | null;
  category: string;
  display_order: number;
  publication_status: "DRAFT" | "PUBLISHED";
  employment_ids: string[];
  education_ids: string[];
  project_ids: string[];
};

/** Editable project case study. */
export type AdminProject = {
  id?: string;
  slug: string;
  title_da: string;
  title_en: string;
  summary_da: string | null;
  summary_en: string | null;
  problem_da: string | null;
  problem_en: string | null;
  solution_da: string | null;
  solution_en: string | null;
  outcomes_da: string | null;
  outcomes_en: string | null;
  architecture_da: string | null;
  architecture_en: string | null;
  challenges_da: string | null;
  challenges_en: string | null;
  lessons_learned_da: string | null;
  lessons_learned_en: string | null;
  technologies: string | null;
  repository_url: string | null;
  display_order: number;
  publication_status: "DRAFT" | "PUBLISHED";
};

/** Readiness information for one administrative content record. */
export type ContentReadinessItem = {
  id: string;
  record_type: "education" | "employment" | "competency" | "project";
  label: string;
  publication_status: "DRAFT" | "PUBLISHED";
  missing_fields: string[];
  source_document_reference: string | null;
  preview_path: string;
};

/** Authenticated preview of one record in its public response shape. */
export type AdminPreview = {
  id: string;
  record_type: ContentReadinessItem["record_type"];
  content: Record<string, unknown>;
};

/** Convert FastAPI string and validation error payloads into readable text. */
export function formatAdminError(detail: unknown): string {
  if (typeof detail === "string") {
    return detail;
  }
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item !== "object" || item === null) {
          return null;
        }
        const issue = item as { loc?: unknown[]; msg?: unknown };
        if (
          issue.loc?.includes("password") &&
          issue.msg === "String should have at least 1 character"
        ) {
          return "Password is required.";
        }
        return typeof issue.msg === "string" ? issue.msg : null;
      })
      .filter((message): message is string => message !== null);
    if (messages.length > 0) {
      return messages.join(" ");
    }
  }
  return "Administration request failed.";
}

async function adminRequest<T>(
  path: string,
  init: Parameters<typeof fetch>[1] = {},
): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!response.ok) {
    let detail: unknown;
    try {
      detail = ((await response.json()) as { detail?: unknown }).detail;
    } catch {
      detail = undefined;
    }
    throw new Error(formatAdminError(detail));
  }
  return (await response.json()) as T;
}

/** Authenticate the administrator and store the session cookie. */
export function loginAdmin(username: string, password: string): Promise<void> {
  return adminRequest("/api/v1/admin/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  }).then(() => undefined);
}

/** End the current administrator session. */
export function logoutAdmin(): Promise<void> {
  return adminRequest("/api/v1/admin/logout", { method: "POST" }).then(
    () => undefined,
  );
}

/** Load editable profile/contact content. */
export function fetchAdminContent(): Promise<AdminContent> {
  return adminRequest<AdminContent>("/api/v1/admin/content");
}

/** Save editable profile/contact content. */
export function saveAdminContent(content: AdminContent): Promise<AdminContent> {
  return adminRequest<AdminContent>("/api/v1/admin/content", {
    method: "PUT",
    body: JSON.stringify(content),
  });
}

/** Load all employment records for administration. */
export function fetchAdminEmployment(): Promise<AdminEmployment[]> {
  return adminRequest<{ items: AdminEmployment[] }>(
    "/api/v1/admin/employment",
  ).then(({ items }) => items);
}

/** Create an employment record. */
export function createAdminEmployment(
  employment: Omit<AdminEmployment, "id">,
): Promise<AdminEmployment> {
  return adminRequest<AdminEmployment>("/api/v1/admin/employment", {
    method: "POST",
    body: JSON.stringify(employment),
  });
}

/** Update an employment record. */
export function updateAdminEmployment(
  employment: AdminEmployment & { id: string },
): Promise<AdminEmployment> {
  return adminRequest<AdminEmployment>(
    `/api/v1/admin/employment/${employment.id}`,
    {
      method: "PUT",
      body: JSON.stringify(employment),
    },
  );
}

/** Delete an employment record. */
export function deleteAdminEmployment(id: string): Promise<void> {
  return adminRequest<{ status: string }>(`/api/v1/admin/employment/${id}`, {
    method: "DELETE",
  }).then(() => undefined);
}

/** Load all education records for administration. */
export function fetchAdminEducation(): Promise<AdminEducation[]> {
  return adminRequest<{ items: AdminEducation[] }>(
    "/api/v1/admin/education",
  ).then(({ items }) => items);
}

/** Create an education record. */
export function createAdminEducation(
  education: Omit<AdminEducation, "id">,
): Promise<AdminEducation> {
  return adminRequest<AdminEducation>("/api/v1/admin/education", {
    method: "POST",
    body: JSON.stringify(education),
  });
}

/** Update an education record. */
export function updateAdminEducation(
  education: AdminEducation & { id: string },
): Promise<AdminEducation> {
  return adminRequest<AdminEducation>(
    `/api/v1/admin/education/${education.id}`,
    {
      method: "PUT",
      body: JSON.stringify(education),
    },
  );
}

/** Delete an education record. */
export function deleteAdminEducation(id: string): Promise<void> {
  return adminRequest<{ status: string }>(`/api/v1/admin/education/${id}`, {
    method: "DELETE",
  }).then(() => undefined);
}

/** Load all competencies for administration. */
export function fetchAdminCompetencies(): Promise<AdminCompetency[]> {
  return adminRequest<{ items: AdminCompetency[] }>(
    "/api/v1/admin/competencies",
  ).then(({ items }) => items);
}

/** Create a competency. */
export function createAdminCompetency(
  competency: Omit<AdminCompetency, "id">,
): Promise<AdminCompetency> {
  return adminRequest<AdminCompetency>("/api/v1/admin/competencies", {
    method: "POST",
    body: JSON.stringify(competency),
  });
}

/** Update a competency. */
export function updateAdminCompetency(
  competency: AdminCompetency & { id: string },
): Promise<AdminCompetency> {
  return adminRequest<AdminCompetency>(
    `/api/v1/admin/competencies/${competency.id}`,
    {
      method: "PUT",
      body: JSON.stringify(competency),
    },
  );
}

/** Delete a competency. */
export function deleteAdminCompetency(id: string): Promise<void> {
  return adminRequest<{ status: string }>(`/api/v1/admin/competencies/${id}`, {
    method: "DELETE",
  }).then(() => undefined);
}

/** Load all projects for administration. */
export function fetchAdminProjects(): Promise<AdminProject[]> {
  return adminRequest<{ items: AdminProject[] }>("/api/v1/admin/projects").then(
    ({ items }) => items,
  );
}

/** Create a project case study. */
export function createAdminProject(
  project: Omit<AdminProject, "id">,
): Promise<AdminProject> {
  return adminRequest<AdminProject>("/api/v1/admin/projects", {
    method: "POST",
    body: JSON.stringify(project),
  });
}

/** Update a project case study. */
export function updateAdminProject(
  project: AdminProject & { id: string },
): Promise<AdminProject> {
  return adminRequest<AdminProject>(`/api/v1/admin/projects/${project.id}`, {
    method: "PUT",
    body: JSON.stringify(project),
  });
}

/** Delete a project case study. */
export function deleteAdminProject(id: string): Promise<void> {
  return adminRequest<{ status: string }>(`/api/v1/admin/projects/${id}`, {
    method: "DELETE",
  }).then(() => undefined);
}

/** Load publication-readiness information for administrative review. */
export function fetchAdminContentReadiness(): Promise<ContentReadinessItem[]> {
  return adminRequest<{ items: ContentReadinessItem[] }>(
    "/api/v1/admin/content-readiness",
  ).then(({ items }) => items);
}

/** Load one authenticated public-shape preview. */
export function fetchAdminPreview(path: string): Promise<AdminPreview> {
  return adminRequest<AdminPreview>(`/api/v1${path}`);
}
