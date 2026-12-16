import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  fetchCompetencies,
  fetchEducation,
  fetchEmployment,
  fetchProfile,
  fetchProjects,
  type CompetencyRecord,
  type EducationRecord,
  type EmploymentRecord,
  type ProfileResponse,
  type ProjectRecord,
} from "../../api/resume";
import {
  publicContentContext,
  type PublicContentState,
} from "./PublicContentContext";

export type PublicContent = {
  education: EducationRecord[];
  employment: EmploymentRecord[];
  competencies: CompetencyRecord[];
  projects: ProjectRecord[];
  profile: ProfileResponse;
};

/** Load and share publication-filtered content between public destinations. */
export function PublicContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PublicContentState>({
    status: "loading",
    data: null,
  });

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchEducation(),
      fetchEmployment(),
      fetchCompetencies(),
      fetchProjects(),
      fetchProfile(),
    ])
      .then(([education, employment, competencies, projects, profile]) => {
        if (active) {
          setState({
            status: "ready",
            data: {
              education,
              employment,
              competencies,
              projects,
              profile: profile ?? { profile: null, links: [] },
            },
          });
        }
      })
      .catch(() => {
        if (active) {
          setState({ status: "error", data: null });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <publicContentContext.Provider value={state}>
      {children}
    </publicContentContext.Provider>
  );
}
