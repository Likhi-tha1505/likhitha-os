import { useEffect, useState } from "react";

export type QuestMissionId =
  | "about"
  | "skills"
  | "projects"
  | "achievements"
  | "resume"
  | "contact";

const missions: Array<{
  id: QuestMissionId;
  title: string;
  description: string;
}> = [
  { id: "about", title: "Meet Sai Likhitha", description: "Open the About Me module." },
  { id: "skills", title: "Inspect the Skill Lab", description: "Open the Skills module." },
  { id: "projects", title: "Explore a project", description: "Open ProjectVerse." },
  { id: "achievements", title: "Visit the achievement vault", description: "Open achievements." },
  { id: "resume", title: "Find the resume", description: "Open the Resume module." },
  { id: "contact", title: "Locate professional profiles", description: "Open Contact Station." },
];

function readProgress(): QuestMissionId[] {
  try {
    const parsed = JSON.parse(localStorage.getItem("likhitha.os.quest") ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((id): id is QuestMissionId =>
          missions.some((mission) => mission.id === id),
        )
      : [];
  } catch {
    return [];
  }
}

export function RecruiterQuest() {
  const [started, setStarted] = useState(
    () => localStorage.getItem("likhitha.os.quest.started") === "true",
  );
  const [paused, setPaused] = useState(
    () => localStorage.getItem("likhitha.os.quest.paused") === "true",
  );
  const [completed, setCompleted] = useState<QuestMissionId[]>(readProgress);

  useEffect(() => {
    const record = (event: Event) => {
      if (!started || paused) return;
      const mission = (event as CustomEvent<QuestMissionId>).detail;
      setCompleted((current) => {
        if (current.includes(mission)) return current;
        const next = [...current, mission];
        localStorage.setItem("likhitha.os.quest", JSON.stringify(next));
        return next;
      });
    };
    window.addEventListener("likhitha:quest-mission", record);
    return () => window.removeEventListener("likhitha:quest-mission", record);
  }, [started, paused]);

  const start = () => {
    setStarted(true);
    setPaused(false);
    localStorage.setItem("likhitha.os.quest.started", "true");
    localStorage.removeItem("likhitha.os.quest.paused");
  };

  const pause = () => {
    setPaused(true);
    localStorage.setItem("likhitha.os.quest.paused", "true");
  };

  const exit = () => {
    setStarted(false);
    setPaused(false);
    localStorage.removeItem("likhitha.os.quest.started");
    localStorage.removeItem("likhitha.os.quest.paused");
  };

  const completedCount = completed.length;
  const progress = Math.round((completedCount / missions.length) * 100);

  return (
    <div className="desktop-app-content quest-app">
      <span className="desktop-app-kicker">Optional Recruiter Quest</span>
      <div className="quest-heading">
        <h2>Explore LIKHITHA.OS</h2>
        <span className="status-badge">{progress}% complete</span>
      </div>
      <div className="quest-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="quest-controls">
        {!started ? (
          <button type="button" onClick={start}>Start quest</button>
        ) : paused ? (
          <button type="button" onClick={() => {
            setPaused(false);
            localStorage.removeItem("likhitha.os.quest.paused");
          }}>Resume quest</button>
        ) : (
          <button type="button" onClick={pause}>Pause quest</button>
        )}
        {started && <button type="button" onClick={exit}>Exit quest</button>}
      </div>
      <div className="quest-missions">
        {missions.map((mission) => {
          const complete = completed.includes(mission.id);
          return (
            <article className={`quest-mission${complete ? " is-complete" : ""}`} key={mission.id}>
              <span className="quest-badge" aria-hidden="true">{complete ? "✓" : "○"}</span>
              <div>
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
              </div>
              <span>{complete ? "Unlocked" : "Open mission"}</span>
            </article>
          );
        })}
      </div>
      {completedCount === missions.length && (
        <p className="quest-complete" role="status">Quest complete. Every badge has been unlocked.</p>
      )}
    </div>
  );
}
