import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { PublicContentProvider } from "./PublicContent";

const navigationItems = [
  { to: "/", label: "Home", end: true },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/competencies", label: "Skills" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

/** Provide persistent navigation and route-level accessibility behavior. */
export function PublicShell() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "Home",
      "/experience": "Experience",
      "/employment": "Employment",
      "/education": "Education",
      "/projects": "Projects",
      "/competencies": "Skills",
      "/about": "About",
      "/contact": "Contact",
      "/terminal": "Terminal",
    };
    const title =
      location.pathname.startsWith("/projects/") &&
      location.pathname !== "/projects"
        ? "Project case study"
        : location.pathname.startsWith("/competencies/")
          ? "Competency"
          : (titles[location.pathname] ?? "Project Autobiography");
    document.title = `${title} · Project Autobiography`;
  }, [location.pathname]);

  useEffect(() => {
    const heading = document.querySelector(
      "#main-content h1, #main-content [data-page-heading]",
    );
    if (heading instanceof globalThis.HTMLElement) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }

    if (!location.hash) {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [location.hash, location.key, location.pathname, location.search]);

  return (
    <PublicContentProvider>
      <a className="public-skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="public-shell-header">
        <nav aria-label="Primary navigation" className="public-shell-nav">
          <NavLink
            aria-label="Project Autobiography home"
            className="public-brand focus-ring"
            to="/"
            end
          >
            <img alt="" height="36" src="/hh-monogram.svg" width="36" />
            <span>Project Autobiography</span>
          </NavLink>
          <button
            aria-controls="public-menu"
            aria-expanded={menuOpen}
            className="public-menu-toggle focus-ring"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span>{menuOpen ? "Close menu" : "Menu"}</span>
          </button>
          <div
            className={`public-menu ${menuOpen ? "public-menu-open" : ""}`}
            id="public-menu"
          >
            <ul>
              {navigationItems.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    className={({ isActive }) =>
                      `public-shell-link focus-ring ${
                        isActive ? "public-shell-link-active" : ""
                      }`
                    }
                    end={end}
                    to={to}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  className={({ isActive }) =>
                    `public-shell-link focus-ring ${
                      isActive ? "public-shell-link-active" : ""
                    }`
                  }
                  to="/terminal"
                >
                  Terminal
                </NavLink>
              </li>
            </ul>
          </div>
          <NavLink className="public-contact-link focus-ring" to="/contact">
            Get in touch
          </NavLink>
        </nav>
      </header>
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="public-shell-footer">
        <span>Project Autobiography</span>
        <NavLink className="focus-ring" to="/contact">
          Get in touch
        </NavLink>
      </footer>
    </PublicContentProvider>
  );
}
