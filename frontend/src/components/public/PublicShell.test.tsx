import { render, screen } from "@testing-library/react";
import { MemoryRouter, Outlet, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PublicShell } from "./PublicShell";
import {
  fetchCompetencies,
  fetchEducation,
  fetchEmployment,
  fetchProfile,
  fetchProjects,
} from "../../api/resume";

vi.mock("../../api/resume");

function renderShell(initialEntry = "/projects") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route element={<PublicShell />}>
          <Route path="*" element={<Outlet context={{}} />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("PublicShell", () => {
  beforeEach(() => {
    vi.mocked(fetchEducation).mockResolvedValue([]);
    vi.mocked(fetchEmployment).mockResolvedValue([]);
    vi.mocked(fetchCompetencies).mockResolvedValue([]);
    vi.mocked(fetchProjects).mockResolvedValue([]);
    vi.mocked(fetchProfile).mockResolvedValue({ profile: null, links: [] });
  });

  it("provides direct-link navigation to the public destinations", async () => {
    renderShell();

    expect(
      await screen.findByRole("link", { name: "Experience" }),
    ).toHaveAttribute("href", "/experience");
    expect(
      screen.queryByRole("link", { name: "Employment" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Education" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Skills" })).toHaveAttribute(
      "href",
      "/competencies",
    );
    expect(screen.getByRole("link", { name: "Terminal" })).toHaveAttribute(
      "href",
      "/terminal",
    );
  });

  it("provides a keyboard-accessible mobile menu control", async () => {
    renderShell();

    await screen.findByRole("link", { name: "Experience" });
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");
  });
});
