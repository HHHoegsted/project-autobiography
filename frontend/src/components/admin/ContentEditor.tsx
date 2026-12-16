import { useEffect, useState } from "react";
import { EducationEditor } from "./EducationEditor";
import { EmploymentEditor } from "./EmploymentEditor";
import { CompetencyEditor } from "./CompetencyEditor";
import { AdminSectionNavigation } from "./AdminSectionNavigation";
import { ProfessionalLinksEditor } from "./ProfessionalLinksEditor";
import { ProfileEditor } from "./ProfileEditor";
import { ProjectEditor } from "./ProjectEditor";
import {
  createAdminEmployment,
  createAdminCompetency,
  createAdminProject,
  deleteAdminCompetency,
  deleteAdminEmployment,
  createAdminEducation,
  deleteAdminEducation,
  deleteAdminProject,
  fetchAdminEducation,
  fetchAdminEmployment,
  fetchAdminProjects,
  fetchAdminCompetencies,
  fetchAdminContent,
  logoutAdmin,
  saveAdminContent,
  updateAdminEmployment,
  updateAdminCompetency,
  updateAdminEducation,
  updateAdminProject,
  type AdminContent,
  type AdminEducation,
  type AdminEmployment,
  type AdminCompetency,
  type AdminLink,
  type AdminProject,
} from "../../api/admin";
const emptyContent: AdminContent = {
  profile: {
    display_name: "",
    professional_title: "",
    summary_da: "",
    summary_en: "",
    about_da: "",
    about_en: "",
    email: "",
    location: "",
    publication_status: "DRAFT",
  },
  links: [],
};

const emptyEmployment: Omit<AdminEmployment, "id"> = {
  title: "",
  organisation: "",
  start_date: null,
  start_date_precision: "UNKNOWN",
  end_date: null,
  end_date_precision: "UNKNOWN",
  seniority_date: null,
  probation_end_date: null,
  responsibilities_da: "",
  responsibilities_en: "",
  achievements_da: "",
  achievements_en: "",
  display_order: 0,
  publication_status: "DRAFT",
  source_document_reference: "",
};

const emptyEducation: Omit<AdminEducation, "id"> = {
  title: "",
  description_da: "",
  description_en: "",
  category: "COURSE",
  group_label: "",
  date_value: null,
  date_precision: "UNKNOWN",
  period_start: null,
  period_end: null,
  display_order: 0,
  publication_status: "DRAFT",
  source_document_reference: "",
};

const emptyCompetency: Omit<AdminCompetency, "id"> = {
  slug: "",
  name_da: "",
  name_en: "",
  description_da: "",
  description_en: "",
  category: "",
  display_order: 0,
  publication_status: "DRAFT",
  employment_ids: [],
  education_ids: [],
  project_ids: [],
};
const emptyProject: Omit<AdminProject, "id"> = {
  slug: "",
  title_da: "",
  title_en: "",
  summary_da: "",
  summary_en: "",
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
  technologies: "",
  repository_url: "",
  display_order: 0,
  publication_status: "DRAFT",
};

export type AdminSection =
  | "profile"
  | "education"
  | "competencies"
  | "links"
  | "employment"
  | "projects";

function ContentEditor({
  onLogout,
  section,
}: {
  onLogout: () => void;
  section: AdminSection;
}) {
  const [content, setContent] = useState<AdminContent>(emptyContent);
  const [employment, setEmployment] = useState<AdminEmployment[]>([]);
  const [education, setEducation] = useState<AdminEducation[]>([]);
  const [competencies, setCompetencies] = useState<AdminCompetency[]>([]);
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savingEmploymentIndex, setSavingEmploymentIndex] = useState<
    number | null
  >(null);
  const [savingEducationIndex, setSavingEducationIndex] = useState<
    number | null
  >(null);
  const [savingCompetencyIndex, setSavingCompetencyIndex] = useState<
    number | null
  >(null);
  const [savingProjectIndex, setSavingProjectIndex] = useState<number | null>(
    null,
  );

  useEffect(() => {
    Promise.all([
      fetchAdminContent(),
      fetchAdminEmployment(),
      fetchAdminEducation(),
      fetchAdminCompetencies(),
      fetchAdminProjects(),
    ])
      .then(
        ([
          loadedContent,
          loadedEmployment,
          loadedEducation,
          loadedCompetencies,
          loadedProjects,
        ]) => {
          setContent(loadedContent);
          setEmployment(loadedEmployment);
          setEducation(loadedEducation);
          setCompetencies(loadedCompetencies);
          setProjects(loadedProjects);
        },
      )
      .catch((loadError: unknown) =>
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Unable to load administration content",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setMessage(null);
    setError(null);
    try {
      setContent(await saveAdminContent(content));
      setMessage("Content saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save content",
      );
    }
  }

  function updateEmployment(index: number, changes: Partial<AdminEmployment>) {
    setEmployment((records) =>
      records.map((record, recordIndex) =>
        recordIndex === index ? { ...record, ...changes } : record,
      ),
    );
  }

  async function saveEmployment(index: number) {
    const record = employment[index];
    if (!record) {
      return;
    }
    setSavingEmploymentIndex(index);
    setMessage(null);
    setError(null);
    try {
      const saved = record.id
        ? await updateAdminEmployment(
            record as AdminEmployment & { id: string },
          )
        : await createAdminEmployment(record);
      setEmployment((records) =>
        records.map((current, recordIndex) =>
          recordIndex === index ? saved : current,
        ),
      );
      setMessage("Employment record saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save employment record",
      );
    } finally {
      setSavingEmploymentIndex(null);
    }
  }

  async function removeEmployment(index: number) {
    const record = employment[index];
    if (!record) {
      return;
    }
    setMessage(null);
    setError(null);
    try {
      if (record.id) {
        await deleteAdminEmployment(record.id);
      }
      setEmployment((records) =>
        records.filter((_, recordIndex) => recordIndex !== index),
      );
      setMessage("Employment record removed.");
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove employment record",
      );
    }
  }

  function updateEducation(index: number, changes: Partial<AdminEducation>) {
    setEducation((records) =>
      records.map((record, recordIndex) =>
        recordIndex === index ? { ...record, ...changes } : record,
      ),
    );
  }

  async function saveEducation(index: number) {
    const record = education[index];
    if (!record) {
      return;
    }
    setSavingEducationIndex(index);
    setMessage(null);
    setError(null);
    try {
      const saved = record.id
        ? await updateAdminEducation(record as AdminEducation & { id: string })
        : await createAdminEducation(record);
      setEducation((records) =>
        records.map((current, recordIndex) =>
          recordIndex === index ? saved : current,
        ),
      );
      setMessage("Education record saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save education record",
      );
    } finally {
      setSavingEducationIndex(null);
    }
  }

  function updateCompetency(index: number, changes: Partial<AdminCompetency>) {
    setCompetencies((records) =>
      records.map((record, recordIndex) =>
        recordIndex === index ? { ...record, ...changes } : record,
      ),
    );
  }

  async function saveCompetency(index: number) {
    const record = competencies[index];
    if (!record) {
      return;
    }
    setSavingCompetencyIndex(index);
    setMessage(null);
    setError(null);
    try {
      const saved = record.id
        ? await updateAdminCompetency(
            record as AdminCompetency & { id: string },
          )
        : await createAdminCompetency(record);
      setCompetencies((records) =>
        records.map((current, recordIndex) =>
          recordIndex === index ? saved : current,
        ),
      );
      setMessage("Competency saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save competency",
      );
    } finally {
      setSavingCompetencyIndex(null);
    }
  }

  async function removeCompetency(index: number) {
    const record = competencies[index];
    if (!record) {
      return;
    }
    setMessage(null);
    setError(null);
    try {
      if (record.id) {
        await deleteAdminCompetency(record.id);
      }
      setCompetencies((records) =>
        records.filter((_, recordIndex) => recordIndex !== index),
      );
      setMessage("Competency removed.");
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove competency",
      );
    }
  }

  async function removeEducation(index: number) {
    const record = education[index];
    if (!record) {
      return;
    }

    setMessage(null);
    setError(null);
    try {
      if (record.id) {
        await deleteAdminEducation(record.id);
      }
      setEducation((records) =>
        records.filter((_, recordIndex) => recordIndex !== index),
      );
      setMessage("Education record removed.");
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove education record",
      );
    }
  }

  function updateProject(index: number, changes: Partial<AdminProject>) {
    setProjects((records) =>
      records.map((record, recordIndex) =>
        recordIndex === index ? { ...record, ...changes } : record,
      ),
    );
  }

  async function saveProject(index: number) {
    const record = projects[index];
    if (!record) return;
    setSavingProjectIndex(index);
    setMessage(null);
    setError(null);
    try {
      const saved = record.id
        ? await updateAdminProject(record as AdminProject & { id: string })
        : await createAdminProject(record);
      setProjects((records) =>
        records.map((current, recordIndex) =>
          recordIndex === index ? saved : current,
        ),
      );
      setMessage("Project saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save project",
      );
    } finally {
      setSavingProjectIndex(null);
    }
  }

  async function removeProject(index: number) {
    const record = projects[index];
    if (!record) return;
    setMessage(null);
    setError(null);
    try {
      if (record.id) await deleteAdminProject(record.id);
      setProjects((records) =>
        records.filter((_, recordIndex) => recordIndex !== index),
      );
      setMessage("Project removed.");
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove project",
      );
    }
  }

  function addLink() {
    const newLink: AdminLink = {
      label: "",
      url: "https://",
      display_order: content.links.length,
      publication_status: "DRAFT",
    };
    setContent({ ...content, links: [...content.links, newLink] });
  }

  async function removeLink(index: number) {
    const nextContent = {
      ...content,
      links: content.links.filter((_, linkIndex) => linkIndex !== index),
    };
    setContent(nextContent);
    setMessage(null);
    setError(null);
    try {
      setContent(await saveAdminContent(nextContent));
      setMessage("Professional link removed.");
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Unable to remove professional link",
      );
    }
  }

  if (loading) {
    return (
      <p className="p-8 text-slate-300">Loading administration content…</p>
    );
  }

  return (
    <main
      id="admin-content"
      className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100"
    >
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-slate-950"
        href="#admin-profile"
      >
        Skip to profile editor
      </a>
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Project Autobiography
            </p>
            <h1 className="mt-3 text-3xl font-bold">Administration</h1>
          </div>
          <button
            className="rounded-lg border border-slate-700 px-4 py-2"
            onClick={() => void logoutAdmin().then(onLogout)}
            type="button"
          >
            Sign out
          </button>
        </header>
        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start">
          <AdminSectionNavigation currentPath={`/admin/${section}`} />
          <div className="space-y-4">
            <section
              aria-label="Editor status"
              className="min-h-12 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3"
            >
              {error && (
                <p className="text-rose-300" role="alert">
                  {error}
                </p>
              )}
              {message && (
                <p className="text-emerald-300" role="status">
                  {message}
                </p>
              )}
              {!error && !message && (
                <p className="text-sm text-slate-400">
                  Choose a section to edit approved résumé content.
                </p>
              )}
            </section>
            <div className="space-y-8">
              {section === "profile" && (
                <ProfileEditor
                  content={content}
                  onChange={setContent}
                  onSave={() => void save()}
                />
              )}
              {section === "education" && (
                <EducationEditor
                  records={education}
                  savingIndex={savingEducationIndex}
                  onChange={updateEducation}
                  onSave={(index) => void saveEducation(index)}
                  onRemove={(index) => void removeEducation(index)}
                  onAdd={() =>
                    setEducation((records) => [
                      ...records,
                      { ...emptyEducation, display_order: records.length * 10 },
                    ])
                  }
                />
              )}
              {section === "competencies" && (
                <CompetencyEditor
                  records={competencies}
                  employment={employment}
                  education={education}
                  projects={projects}
                  savingIndex={savingCompetencyIndex}
                  onChange={updateCompetency}
                  onSave={(index) => void saveCompetency(index)}
                  onRemove={(index) => void removeCompetency(index)}
                  onAdd={() =>
                    setCompetencies((records) => [
                      ...records,
                      {
                        ...emptyCompetency,
                        display_order: records.length * 10,
                      },
                    ])
                  }
                />
              )}
              {section === "links" && (
                <ProfessionalLinksEditor
                  content={content}
                  onChange={setContent}
                  onAdd={addLink}
                  onSave={() => void save()}
                  onRemove={(index) => void removeLink(index)}
                />
              )}
              {section === "employment" && (
                <EmploymentEditor
                  records={employment}
                  savingIndex={savingEmploymentIndex}
                  onChange={updateEmployment}
                  onSave={(index) => void saveEmployment(index)}
                  onRemove={(index) => void removeEmployment(index)}
                  onAdd={() =>
                    setEmployment((records) => [
                      ...records,
                      {
                        ...emptyEmployment,
                        display_order: records.length * 10,
                      },
                    ])
                  }
                />
              )}
              {section === "projects" && (
                <ProjectEditor
                  records={projects}
                  savingIndex={savingProjectIndex}
                  onChange={updateProject}
                  onSave={(index) => void saveProject(index)}
                  onRemove={(index) => void removeProject(index)}
                  onAdd={() =>
                    setProjects((records) => [
                      ...records,
                      { ...emptyProject, display_order: records.length * 10 },
                    ])
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContentEditor;
