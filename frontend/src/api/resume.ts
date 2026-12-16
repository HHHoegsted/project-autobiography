/** Date value returned by the public résumé API. */
export type ResumeDate = {
  value: string | null;
  precision: "DAY" | "MONTH" | "YEAR" | "UNKNOWN";
};

/** Public education record. */
export type EducationRecord = {
  id: string;
  title: string;
  description_da: string | null;
  description_en: string | null;
  category: string;
  group_label: string | null;
  date: ResumeDate;
  period_start: string | null;
  period_end: string | null;
  display_order: number;
};

/** Public employment record. */
export type EmploymentRecord = {
  id: string;
  title: string | null;
  organisation: string | null;
  responsibilities_da: string | null;
  responsibilities_en: string | null;
  achievements_da: string | null;
  achievements_en: string | null;
  start_date: ResumeDate;
  end_date: ResumeDate;
  display_order: number;
};

/** Public profile and contact content. */
export type PublicProfile = {
  display_name: string | null;
  professional_title: string | null;
  summary_da: string | null;
  summary_en: string | null;
  about_da: string | null;
  about_en: string | null;
  email: string | null;
  location: string | null;
};

/** Public professional profile link. */
export type ProfileLink = {
  id: string;
  label: string;
  url: string;
  display_order: number;
};

/** Publication-filtered profile response. */
export type ProfileResponse = {
  profile: PublicProfile | null;
  links: ProfileLink[];
};

/** Published employment evidence attached to a competency. */
export type CompetencyEmploymentEvidence = {
  id: string;
  title: string | null;
  organisation: string | null;
};

/** Published education evidence attached to a competency. */
export type CompetencyEducationEvidence = {
  id: string;
  title: string;
};

/** Published project evidence attached to a competency. */
export type CompetencyProjectEvidence = {
  id: string;
  slug: string;
  title: string;
};

/** Public competency and its publication-safe evidence. */
export type CompetencyRecord = {
  id: string;
  slug: string;
  name_da: string;
  name_en: string;
  description_da: string | null;
  description_en: string | null;
  category: string;
  display_order: number;
  employment_evidence: CompetencyEmploymentEvidence[];
  education_evidence: CompetencyEducationEvidence[];
  project_evidence: CompetencyProjectEvidence[];
};

/** Public published project case study. */
export type ProjectRecord = {
  id: string;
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
};

async function fetchRecords<T>(path: string): Promise<T[]> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error("Résumé content request failed");
  }
  const payload = (await response.json()) as { items: T[] };
  return payload.items;
}

/** Fetch published education records. */
export function fetchEducation(): Promise<EducationRecord[]> {
  return fetchRecords<EducationRecord>("/api/v1/resume/education");
}

/** Fetch published employment records. */
export function fetchEmployment(): Promise<EmploymentRecord[]> {
  return fetchRecords<EmploymentRecord>("/api/v1/resume/employment");
}

/** Fetch published profile and contact content. */
export function fetchProfile(): Promise<ProfileResponse> {
  return fetch("/api/v1/resume/profile").then(async (response) => {
    if (!response.ok) {
      throw new Error("Profile content request failed");
    }
    return (await response.json()) as ProfileResponse;
  });
}

/** Fetch published competencies and their published evidence. */
export function fetchCompetencies(): Promise<CompetencyRecord[]> {
  return fetchRecords<CompetencyRecord>("/api/v1/resume/competencies");
}

/** Fetch published project case studies. */
export function fetchProjects(): Promise<ProjectRecord[]> {
  return fetchRecords<ProjectRecord>("/api/v1/resume/projects");
}

/** Fetch one published project case study by its stable slug. */
export function fetchProject(slug: string): Promise<ProjectRecord> {
  return fetch(`/api/v1/resume/projects/${encodeURIComponent(slug)}`).then(
    async (response) => {
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Project not found");
        }
        throw new Error("Project content request failed");
      }
      return (await response.json()) as ProjectRecord;
    },
  );
}
