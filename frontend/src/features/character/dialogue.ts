import type { PlanetId } from "../../pages/UniversePage";

export type CharacterState =
  | "IDLE"
  | "INTRODUCTION"
  | "PLANET_SELECTED"
  | "TRAVELLING"
  | "EXPLORING"
  | "THINKING"
  | "EXPLAINING"
  | "RETURNING"
  | "CELEBRATING"
  | "SKIPPED";

export type CharacterDialogue = {
  state: CharacterState;
  message: string;
  suggestion?: string;
};

export const dialogueByPlanet: Record<PlanetId, CharacterDialogue> = {
  about: {
    state: "EXPLAINING",
    message: "Welcome! The About section introduces Sai Likhitha and the learning journey.",
    suggestion: "Education",
  },
  skills: {
    state: "EXPLAINING",
    message: "Here are the technologies and tools linked to Sai Likhitha's verified work.",
    suggestion: "Projects",
  },
  projects: {
    state: "EXPLAINING",
    message: "Explore the project collection. EUNOIA is presented as an emotional-support and regret-sharing platform.",
    suggestion: "Skills",
  },
  achievements: {
    state: "EXPLAINING",
    message: "This section is reserved for verified achievements and activities.",
    suggestion: "Education",
  },
  education: {
    state: "EXPLAINING",
    message: "This section covers the B.Tech in Artificial Intelligence and Data Science at Vishnu Institute of Technology.",
    suggestion: "Skills",
  },
  contact: {
    state: "EXPLAINING",
    message: "Use the Contact section to find owner-approved professional links.",
    suggestion: "Projects",
  },
};

export function getInitialDialogue(visited: Set<PlanetId>, planet: PlanetId): CharacterDialogue {
  const base = dialogueByPlanet[planet];
  if (visited.has(planet)) {
    return {
      state: "PLANET_SELECTED",
      message: `You're back in ${planet === "about" ? "About" : planet.charAt(0).toUpperCase() + planet.slice(1)}. Continue when ready.`,
      suggestion: base.suggestion,
    };
  }
  return base;
}
