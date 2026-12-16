import { useEffect, useState } from "react";

type NavigationSection = {
  id: string;
  label: string;
  accessibleLabel?: string;
};

const navigationSections: NavigationSection[] = [
  { id: "about", label: "About" },
  { id: "competencies", label: "Skills", accessibleLabel: "Competencies" },
  { id: "education", label: "Education" },
  { id: "employment", label: "Experience", accessibleLabel: "Employment" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

/** Render persistent public navigation with active section wayfinding. */
export function PrimaryNavigation() {
  const [activeSection, setActiveSection] = useState("about");
  const [isCompact, setIsCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observedSections = navigationSections
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);

    if (typeof globalThis.IntersectionObserver === "undefined") {
      return;
    }

    const observer = new globalThis.IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateScrollState = () => {
      const maximumScroll =
        document.documentElement.scrollHeight - globalThis.innerHeight;
      const progress =
        maximumScroll > 0
          ? Math.round((globalThis.scrollY / maximumScroll) * 100)
          : 0;

      setIsCompact(globalThis.scrollY > 80);
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    updateScrollState();
    globalThis.addEventListener("scroll", updateScrollState, { passive: true });
    globalThis.addEventListener("resize", updateScrollState);
    return () => {
      globalThis.removeEventListener("scroll", updateScrollState);
      globalThis.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`primary-nav ${
        isCompact ? "primary-nav-compact" : ""
      } flex flex-wrap items-center justify-between gap-4 px-4 py-3 sm:gap-6 sm:px-5`}
    >
      <a
        className="focus-ring flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-copy)]"
        href="#profile"
      >
        <img
          alt="Hans-Henrik Høgsted"
          className="size-9 rounded-full border border-[var(--color-cyan)] bg-[var(--color-ink)] p-1"
          height="36"
          src="/hh-monogram.svg"
          width="36"
        />
        <span className={isCompact ? "hidden sm:inline" : ""}>
          Project Autobiography
        </span>
      </a>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--color-muted)]">
        {navigationSections.map(({ id, label, accessibleLabel }) => (
          <li key={id}>
            <a
              aria-current={activeSection === id ? "location" : undefined}
              className="primary-nav-link focus-ring hover:text-[var(--color-cyan)] focus:text-[var(--color-cyan)]"
              href={`#${id}`}
            >
              {accessibleLabel ? (
                <>
                  <span aria-hidden="true">{label}</span>
                  <span className="sr-only">{accessibleLabel}</span>
                </>
              ) : (
                label
              )}
            </a>
          </li>
        ))}
      </ul>
      <div
        aria-label="Page reading progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={scrollProgress}
        className="primary-nav-progress"
        role="progressbar"
      >
        <span style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      </div>
      {isCompact && (
        <a className="primary-nav-top focus-ring" href="#profile">
          Back to top
        </a>
      )}
    </nav>
  );
}
