import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { DesktopDock, type DesktopAppId } from "./DesktopDock";
import {
  achievements,
  contact,
  education,
  profile,
  projects,
  skillGroups,
} from "../../data/portfolio";
import { LikhiBotChat } from "../likhibot/LikhiBotChat";
import { RecruiterQuest } from "../quest/RecruiterQuest";
import { Settings } from "../settings/Settings";
import { PublishedPortfolioContent } from "../portfolio/PublishedPortfolioContent";

type WindowState = {
  id: DesktopAppId;
  title: string;
  minimized: boolean;
  maximized: boolean;
  z: number;
  x: number;
  y: number;
  restoreX: number;
  restoreY: number;
};

type DesktopWindowManagerProps = {
  openRequest: { id: DesktopAppId; nonce: number } | null;
};

const appTitles: Record<DesktopAppId, string> = {
  home: "Home",
  about: "About Me",
  apps: "Applications",
  projects: "ProjectVerse",
  skills: "Skill Lab",
  achievements: "Achievement Vault",
  education: "Education",
  contact: "Contact Station",
  likhibot: "LIKHI Bot",
  quest: "Recruiter Quest",
  settings: "Settings",
  resume: "Resume",
};

function appContent(id: DesktopAppId) {
  if (id === "home" || id === "about") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">About Me</span>
        <PublishedPortfolioContent section="profile" />
      </div>
    );
  }

  if (id === "skills") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">Skill Lab</span>
        <h2>Technology inventory</h2>
        <PublishedPortfolioContent section="skills" />
      </div>
    );
  }

  if (id === "resume") {
    return (
      <div className="desktop-app-content">
        <span className="desktop-app-kicker">Resume Station</span>
        <h2>Resume pending publication</h2>
        <p>A verified PDF has not been approved and added to the public assets yet.</p>
        <a
          href="/api/resume/download"
          target="_blank"
          rel="noreferrer"
          className="landing-link ui-button ui-button-primary"
        >
          Try public resume download
        </a>
      </div>
    );
  }

  if (id === "projects") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">ProjectVerse</span>
        <h2>Verified project collection</h2>
        <PublishedPortfolioContent section="projects" />
      </div>
    );
  }

  if (id === "achievements") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">Achievement Vault</span>
        <h2>Verified activity record</h2>
        <PublishedPortfolioContent section="achievements" />
      </div>
    );
  }

  if (id === "education") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">Education</span>
        <h2>Academic timeline</h2>
        <PublishedPortfolioContent section="education" />
      </div>
    );
  }

  if (id === "contact") {
    return (
      <div className="desktop-app-content portfolio-module">
        <span className="desktop-app-kicker">Contact Station</span>
        <h2>Professional links</h2>
        <PublishedPortfolioContent section="contact" />
      </div>
    );
  }

  if (id === "likhibot") {
    return (
      <div className="desktop-app-content likhi-app">
        <span className="desktop-app-kicker">Portfolio Assistant</span>
        <h2>LIKHI Bot</h2>
        <LikhiBotChat />
      </div>
    );
  }

  if (id === "quest") {
    return <RecruiterQuest />;
  }

  if (id === "settings") {
    return <Settings />;
  }

  const descriptions: Partial<Record<DesktopAppId, string>> = {
    home: "Direct access to the LIKHITHA.OS portfolio.",
    apps: "Open portfolio modules directly from the desktop.",
    skills: "Programming, web development, AI/ML and developer tools.",
    settings: "Accessibility and reduced-motion preferences.",
  };

  return (
    <div className="desktop-app-content">
      <span className="desktop-app-kicker">{appTitles[id]}</span>
      <h2>{appTitles[id]}</h2>
      <p>{descriptions[id]}</p>
    </div>
  );
}

export function DesktopWindowManager({
  openRequest,
}: DesktopWindowManagerProps) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeId, setActiveId] = useState<DesktopAppId | null>(null);
  const topZ = useRef(20);

  const openApp = (id: DesktopAppId) => {
    const questMission: Partial<Record<DesktopAppId, string>> = {
      about: "about",
      skills: "skills",
      projects: "projects",
      achievements: "achievements",
      resume: "resume",
      contact: "contact",
    };
    const mission = questMission[id];
    if (mission) {
      window.dispatchEvent(
        new CustomEvent("likhitha:quest-mission", { detail: mission }),
      );
    }
    topZ.current += 1;
    setWindows((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id
            ? { ...item, minimized: false, z: topZ.current }
            : item,
        );
      }
      const index = current.length % 5;
      return [
        ...current,
        {
          id,
          title: appTitles[id],
          minimized: false,
          maximized: false,
          z: topZ.current,
          x: 86 + index * 28,
          y: 82 + index * 24,
          restoreX: 86 + index * 28,
          restoreY: 82 + index * 24,
        },
      ];
    });
    setActiveId(id);
  };

  useEffect(() => {
    if (openRequest) openApp(openRequest.id);
  }, [openRequest]);

  const focusApp = (id: DesktopAppId) => {
    topZ.current += 1;
    setActiveId(id);
    setWindows((current) =>
      current.map((item) =>
        item.id === id ? { ...item, z: topZ.current } : item,
      ),
    );
  };

  const closeApp = (id: DesktopAppId) => {
    setWindows((current) => current.filter((item) => item.id !== id));
    setActiveId((current) => (current === id ? null : current));
  };

  const minimizeApp = (id: DesktopAppId) => {
    setWindows((current) =>
      current.map((item) =>
        item.id === id ? { ...item, minimized: true } : item,
      ),
    );
    setActiveId(null);
  };

  const toggleMaximize = (id: DesktopAppId) => {
    setWindows((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        if (item.maximized) {
          return {
            ...item,
            maximized: false,
            x: item.restoreX,
            y: item.restoreY,
          };
        }
        return {
          ...item,
          maximized: true,
          restoreX: item.x,
          restoreY: item.y,
          x: 18,
          y: 18,
        };
      }),
    );
  };

  const dragWindow = (
    id: DesktopAppId,
    event: ReactPointerEvent<HTMLElement>,
  ) => {
    if ((event.target as HTMLElement).closest("button")) return;
    if (window.matchMedia("(max-width: 560px)").matches) return;
    const windowElement = event.currentTarget.parentElement;
    if (!windowElement) return;
    const rect = windowElement.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const originX = rect.left;
    const originY = rect.top;
    event.currentTarget.setPointerCapture(event.pointerId);

    const move = (moveEvent: PointerEvent) => {
      setWindows((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                x: Math.max(8, originX + moveEvent.clientX - startX),
                y: Math.max(64, originY + moveEvent.clientY - startY),
              }
            : item,
        ),
      );
    };
    const stop = () => {
      event.currentTarget.removeEventListener("pointermove", move);
      event.currentTarget.removeEventListener("pointerup", stop);
    };
    event.currentTarget.addEventListener("pointermove", move);
    event.currentTarget.addEventListener("pointerup", stop);
  };

  const openAppIds = windows
    .filter((item) => !item.minimized)
    .map((item) => item.id);

  return (
    <>
      {windows
        .filter((item) => !item.minimized)
        .map((item) => (
          <section
            key={item.id}
            className={`desktop-window${item.maximized ? " is-maximized" : ""}${activeId === item.id ? " is-active" : ""}`}
            role="dialog"
            aria-label={item.title}
            style={
              item.maximized
                ? { zIndex: item.z }
                : { zIndex: item.z, left: item.x, top: item.y }
            }
            onPointerDown={() => focusApp(item.id)}
          >
            <header
              className="desktop-window-header"
              onPointerDown={(event) => dragWindow(item.id, event)}
            >
              <span className="desktop-window-title">{item.title}</span>
              <div className="desktop-window-controls">
                <button type="button" onClick={() => minimizeApp(item.id)} aria-label={`Minimize ${item.title}`}>−</button>
                <button type="button" onClick={() => toggleMaximize(item.id)} aria-label={item.maximized ? `Restore ${item.title}` : `Maximize ${item.title}`}>
                  {item.maximized ? "▣" : "□"}
                </button>
                <button type="button" onClick={() => closeApp(item.id)} aria-label={`Close ${item.title}`}>×</button>
              </div>
            </header>
            <div className="desktop-window-content">
              {appContent(item.id)}
            </div>
          </section>
        ))}
      <DesktopDock
        openAppIds={openAppIds}
        activeAppId={activeId}
        onOpen={openApp}
      />
    </>
  );
}
