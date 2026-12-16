import type { ProfileResponse } from "../../api/resume";

export function ContactSection({ profile }: { profile: ProfileResponse }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-panel scroll-mt-8 rounded-2xl p-6 sm:p-8"
    >
      <h2 id="contact-heading" className="text-xl font-semibold">
        Contact
      </h2>
      <p className="mt-3 max-w-2xl text-slate-300">
        {profile.profile
          ? [profile.profile.email, profile.profile.location]
              .filter(Boolean)
              .join(" · ") || "Contact details are not published yet."
          : "Contact details and professional profile links will appear here when they are explicitly approved for publication."}
      </p>
      {profile.links.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <a
                className="text-cyan-300 underline decoration-cyan-700 underline-offset-4 hover:text-cyan-200 focus:text-cyan-200"
                href={link.url}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
