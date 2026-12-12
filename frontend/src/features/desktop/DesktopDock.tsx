import { Button } from "../../components/common/Button";

export type DesktopAppId =
  | "home"
  | "about"
  | "apps"
  | "projects"
  | "skills"
  | "achievements"
  | "education"
  | "contact"
  | "likhibot"
  | "quest"
  | "settings"
  | "resume";

export const desktopApps: Array<{ id: DesktopAppId; label: string; icon: string }> = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "apps", label: "Apps", icon: "▦" },
  { id: "projects", label: "Projects", icon: "◇" },
  { id: "skills", label: "Skills", icon: "⌁" },
  { id: "likhibot", label: "LIKHI Bot", icon: "✦" },
  { id: "quest", label: "Recruiter Quest", icon: "◎" },
  { id: "settings", label: "Settings", icon: "⚙" },
  { id: "resume", label: "Resume", icon: "↗" },
];

type DesktopDockProps = {
  openAppIds: DesktopAppId[];
  activeAppId: DesktopAppId | null;
  onOpen: (id: DesktopAppId) => void;
};

export function DesktopDock({
  openAppIds,
  activeAppId,
  onOpen,
}: DesktopDockProps) {
  return (
    <nav className="desktop-dock" aria-label="LIKHITHA.OS application dock">
      {desktopApps.map((app) => {
        const open = openAppIds.includes(app.id);
        const active = activeAppId === app.id;
        return (
          <Button
            key={app.id}
            variant="ghost"
            iconOnly
            className={`desktop-dock-button${open ? " is-open" : ""}${active ? " is-active" : ""}`}
            aria-label={app.label}
            aria-pressed={active}
            title={app.label}
            onClick={() => onOpen(app.id)}
          >
            <span aria-hidden="true">{app.icon}</span>
          </Button>
        );
      })}
    </nav>
  );
}
