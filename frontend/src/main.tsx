import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminApp from "./AdminApp";
import { PublicShell } from "./components/public/PublicShell";
import {
  AboutPage,
  CompetenciesPage,
  CompetencyDetailPage,
  ContactPage,
  EducationPage,
  EmploymentPage,
  ExperiencePage,
  HomePage,
  ProjectRoutePage,
  ProjectsPage,
  TerminalPage,
} from "./pages/PublicPages";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route element={<PublicShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/employment" element={<EmploymentPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectSlug" element={<ProjectRoutePage />} />
          <Route path="/competencies" element={<CompetenciesPage />} />
          <Route
            path="/competencies/:competencySlug"
            element={<CompetencyDetailPage />}
          />
          <Route
            path="/skills"
            element={<Navigate replace to="/competencies" />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
