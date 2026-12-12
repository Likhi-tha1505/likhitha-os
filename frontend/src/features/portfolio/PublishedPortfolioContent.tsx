import { useEffect, useState } from "react";
import {
  achievements,
  contact,
  education,
  profile,
  projects,
  skillGroups,
} from "../../data/portfolio";

type PublishedPortfolioContentProps = {
  section:
    | "profile"
    | "projects"
    | "skills"
    | "achievements"
    | "education"
    | "experience"
    | "certifications"
    | "contact";
};

export function PublishedPortfolioContent({
  section,
}: PublishedPortfolioContentProps) {
  const [items, setItems] = useState<unknown[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/${section}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Published portfolio data is unavailable.");
        return response.json();
      })
      .then((body) => setItems(Array.isArray(body) ? body : [body]))
      .catch((caught: unknown) => {
        if (caught instanceof DOMException && caught.name === "AbortError") return;
        const fallback =
          section === "profile"
            ? [profile]
            : section === "projects"
              ? projects
              : section === "skills"
                ? skillGroups.flatMap((group) =>
                    group.skills.map((skill) => ({
                      name: skill,
                      category: group.category,
                      status: "PUBLISHED",
                    })),
                  )
                : section === "achievements"
                  ? achievements
                  : section === "education"
                    ? education
                    : section === "contact"
                      ? [
                          { label: "GitHub", url: contact.github, status: "PUBLISHED" },
                          { label: "LinkedIn", status: "TODO", url: null },
                          { label: "Email", status: "TODO", url: null },
                        ]
                      : [];
        setItems(fallback as unknown[]);
        setError(null);
      });
    return () => controller.abort();
  }, [section]);

  if (error) return <p className="todo-copy">{error}</p>;
  if (items.length === 0) return <p>Loading published content…</p>;

  if (section === "profile") {
    const profile = items[0] as {
      name?: string;
      role?: string;
      institution?: string;
      introduction?: string;
      photoUrl?: string;
    };
    return (
      <div className="portfolio-profile">
        {profile.photoUrl && (
          <img src={profile.photoUrl} alt={profile.name ?? "Profile"} width="1161" height="1354" />
        )}
        <div>
          <h2>{profile.name ?? "Sai Likhitha"}</h2>
          <p>{profile.role ?? "B.Tech Artificial Intelligence and Data Science student"}</p>
          <p>{profile.institution ?? "Vishnu Institute of Technology, Bhimavaram"}</p>
          {profile.introduction && <p>{profile.introduction}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-grid">
      {items.map((item, index) => {
        const record = item as Record<string, unknown>;
        const title = String(
          record.title ?? record.name ?? record.degree ?? record.label ?? record.organization ?? "Untitled",
        );
        const description = String(
          record.description ?? record.role ?? record.category ?? record.institution ?? "",
        );
        return (
          <article className="portfolio-card" key={String(record.id ?? index)}>
            <h3>{title}</h3>
            {description && <p>{description}</p>}
            {typeof record.status === "string" && (
              <span className="status-badge">{record.status}</span>
            )}
            {(typeof record.repositoryUrl === "string" || typeof record.repository === "string") && (
              <a
                href={String(record.repositoryUrl ?? record.repository)}
                target="_blank"
                rel="noreferrer"
                className="likhi-suggestion"
              >
                Repository
              </a>
            )}
          </article>
        );
      })}
    </div>
  );
}
