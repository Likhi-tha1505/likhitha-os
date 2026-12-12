import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";
import { getInitialDialogue, type CharacterDialogue, type CharacterState } from "../features/character/dialogue";
import { SpeechBubble } from "../features/character/SpeechBubble";
import { DesktopWindowManager } from "../features/desktop/DesktopWindowManager";
import type { DesktopAppId } from "../features/desktop/DesktopDock";

const GalaxyScene = lazy(() => import("../features/galaxy/GalaxyScene"));

export type PlanetId = "about" | "skills" | "projects" | "achievements" | "education" | "contact";

export const planets: Array<{ id: PlanetId; label: string; color: string }> = [
  { id: "about", label: "About", color: "#C4B5FD" },
  { id: "skills", label: "Skills", color: "#60A5FA" },
  { id: "projects", label: "Projects", color: "#8B5CF6" },
  { id: "achievements", label: "Achievements", color: "#F5C78E" },
  { id: "education", label: "Education", color: "#9DE8D0" },
  { id: "contact", label: "Contact", color: "#F2A7C3" },
];

function hasWebGLSupport() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function UniversePage() {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetId | null>(null);
  const [characterMenuOpen, setCharacterMenuOpen] = useState(false);
  const [characterState, setCharacterState] = useState<CharacterState>("IDLE");
  const [dialogue, setDialogue] = useState<CharacterDialogue | null>(null);
  const [visitedPlanets, setVisitedPlanets] = useState<Set<PlanetId>>(
    () => {
      try {
        const stored = JSON.parse(sessionStorage.getItem("likhitha.os.visited") ?? "[]");
        return new Set<PlanetId>(
          Array.isArray(stored)
            ? stored.filter((id): id is PlanetId =>
                planets.some((planet) => planet.id === id),
              )
            : [],
        );
      } catch {
        return new Set<PlanetId>();
      }
    },
  );
  const [webglSupported, setWebglSupported] = useState(true);
  const [motionReduced, setMotionReduced] = useState(false);
  const [quality, setQuality] = useState<"high" | "balanced" | "low">("balanced");
  const [desktopOpenRequest, setDesktopOpenRequest] = useState<
    { id: DesktopAppId; nonce: number } | null
  >(null);

  useEffect(() => {
    setWebglSupported(hasWebGLSupport());
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setMotionReduced(media.matches);
    updateMotion();
    try {
      const stored = JSON.parse(
        localStorage.getItem("likhitha.os.settings") ?? "{}",
      );
      setQuality(stored.quality ?? "balanced");
      setMotionReduced(
        media.matches || stored.reducedMotion === true,
      );
    } catch {
      setQuality("balanced");
    }
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const openApp = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      const appBySuggestion: Partial<Record<string, DesktopAppId>> = {
        about: "about",
        projects: "projects",
        skills: "skills",
        achievements: "achievements",
        education: "education",
        contact: "contact",
      };
      const app = appBySuggestion[detail];
      if (app) {
        setDesktopOpenRequest((current) => ({
          id: app,
          nonce: (current?.nonce ?? 0) + 1,
        }));
      }
    };
    window.addEventListener("likhitha:open-app", openApp);
    return () => window.removeEventListener("likhitha:open-app", openApp);
  }, []);

  const selected = planets.find((planet) => planet.id === selectedPlanet);

  useEffect(() => {
    if (!selectedPlanet) return;
    const planetApp: Partial<Record<PlanetId, DesktopAppId>> = {
      about: "about",
      skills: "skills",
      projects: "projects",
      achievements: "achievements",
      education: "education",
      contact: "contact",
    };
    const app = planetApp[selectedPlanet];
    if (app) {
      setDesktopOpenRequest((current) => ({
        id: app,
        nonce: (current?.nonce ?? 0) + 1,
      }));
    }
  }, [selectedPlanet]);

  useEffect(() => {
    if (!selectedPlanet) {
      if (characterState !== "SKIPPED") setCharacterState("RETURNING");
      return;
    }

    setCharacterState("TRAVELLING");
    const travellingTimer = window.setTimeout(() => {
      setCharacterState("EXPLORING");
      setDialogue(getInitialDialogue(visitedPlanets, selectedPlanet));
      setVisitedPlanets((current) => {
        const next = new Set(current);
        next.add(selectedPlanet);
        sessionStorage.setItem(
          "likhitha.os.visited",
          JSON.stringify(Array.from(next)),
        );
        return next;
      });
    }, motionReduced ? 0 : 420);

    return () => window.clearTimeout(travellingTimer);
  }, [selectedPlanet, motionReduced]);

  const selectByName = (name: string) => {
    const found = planets.find(
      (planet) => planet.label.toLowerCase() === name.toLowerCase(),
    );
    if (found) setSelectedPlanet(found.id);
  };

  const closeDialogue = () => {
    setDialogue(null);
    setCharacterState("SKIPPED");
  };

  const skipDialogue = () => {
    setDialogue(null);
    setCharacterState("SKIPPED");
  };

  return (
    <main className="universe-page">
      <header className="universe-header">
        <Link className="universe-brand" to="/" aria-label="LIKHITHA.OS home">
          LIKHITHA<span>.OS</span>
        </Link>
        <div className="universe-header-actions">
          <p className="universe-status">
            <span aria-hidden="true" />
            Galaxy view
          </p>
          <Button
            variant="secondary"
            onClick={() => setCharacterMenuOpen(true)}
          >
            Ask Mini
          </Button>
        </div>
      </header>

      {webglSupported ? (
        <Suspense
          fallback={
            <div className="galaxy-loading" role="status">
              Loading galaxy…
            </div>
          }
        >
          <GalaxyScene
            selectedPlanet={selectedPlanet}
            onSelectPlanet={setSelectedPlanet}
            reducedMotion={motionReduced}
            onCharacterActivate={() => setCharacterMenuOpen(true)}
            characterState={characterState}
            quality={quality}
          />
        </Suspense>
      ) : (
        <div className="galaxy-fallback" role="img" aria-label="Static galaxy navigation fallback">
          <div className="fallback-star" />
        </div>
      )}

      <nav className="planet-navigation" aria-label="Portfolio planet navigation">
        {planets.map((planet) => (
          <Button
            key={planet.id}
            variant={selectedPlanet === planet.id ? "primary" : "secondary"}
            id={`${planet.id}-planet`}
            title={`${planet.label} planet`}
            aria-pressed={selectedPlanet === planet.id}
            onClick={() =>
              setSelectedPlanet((current) => (current === planet.id ? null : planet.id))
            }
          >
            <span
              className="planet-nav-dot"
              style={{ backgroundColor: planet.color }}
              aria-hidden="true"
            />
            {planet.label}
          </Button>
        ))}
      </nav>

      {selected && (
        <section className="planet-inspector" aria-live="polite">
          <div>
            <span>Selected system</span>
            <strong>{selected.label}</strong>
          </div>
          <Button variant="ghost" onClick={() => setSelectedPlanet(null)}>
            Reset view
          </Button>
        </section>
      )}

      {characterMenuOpen && (
        <aside className="character-menu" aria-label="Mini Likhitha interaction menu">
          <div className="character-menu-heading">
            <strong>Mini Likhitha</strong>
            <Button
              variant="ghost"
              iconOnly
              aria-label="Close character menu"
              onClick={() => setCharacterMenuOpen(false)}
            >
              ×
            </Button>
          </div>
          <nav aria-label="Character actions">
            <button type="button" onClick={() => setSelectedPlanet("projects")}>
              Show me your projects
            </button>
            <button type="button" onClick={() => setSelectedPlanet("about")}>
              Tell me about yourself
            </button>
            <button type="button" onClick={() => setSelectedPlanet("skills")}>
              Let's explore your skills
            </button>
          </nav>
        </aside>
      )}

      <SpeechBubble
        dialogue={dialogue}
        reducedMotion={motionReduced}
        onClose={closeDialogue}
        onSkip={skipDialogue}
        onSuggestion={selectByName}
      />

      <DesktopWindowManager openRequest={desktopOpenRequest} />
    </main>
  );
}
