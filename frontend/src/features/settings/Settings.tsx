import { useEffect, useState } from "react";

type SettingsState = {
  sound: boolean;
  reducedMotion: boolean;
  quality: "high" | "balanced" | "low";
  visualEffects: boolean;
};

const defaults: SettingsState = {
  sound: false,
  reducedMotion: false,
  quality: "balanced",
  visualEffects: true,
};

function readSettings(): SettingsState {
  try {
    const stored = JSON.parse(localStorage.getItem("likhitha.os.settings") ?? "{}");
    return { ...defaults, ...stored };
  } catch {
    return defaults;
  }
}

export function Settings() {
  const [settings, setSettings] = useState<SettingsState>(readSettings);

  useEffect(() => {
    localStorage.setItem("likhitha.os.settings", JSON.stringify(settings));
    document.documentElement.dataset.reducedMotion =
      settings.reducedMotion ? "true" : "false";
    document.documentElement.dataset.effects =
      settings.visualEffects ? "true" : "false";
  }, [settings]);

  const update = <K extends keyof SettingsState>(
    key: K,
    value: SettingsState[K],
  ) => setSettings((current) => ({ ...current, [key]: value }));

  return (
    <div className="desktop-app-content settings-app">
      <span className="desktop-app-kicker">Accessibility and preferences</span>
      <h2>Settings</h2>
      <div className="settings-list">
        <label>
          <span>
            <strong>Sound</strong>
            <small>Enable optional interface audio</small>
          </span>
          <input
            type="checkbox"
            checked={settings.sound}
            onChange={(event) => update("sound", event.target.checked)}
          />
        </label>
        <label>
          <span>
            <strong>Reduced motion</strong>
            <small>Minimize nonessential movement</small>
          </span>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(event) => update("reducedMotion", event.target.checked)}
          />
        </label>
        <label>
          <span>
            <strong>Visual effects</strong>
            <small>Use glow and atmospheric effects</small>
          </span>
          <input
            type="checkbox"
            checked={settings.visualEffects}
            onChange={(event) => update("visualEffects", event.target.checked)}
          />
        </label>
        <label>
          <span>
            <strong>3D quality</strong>
            <small>Balance detail and device performance</small>
          </span>
          <select
            value={settings.quality}
            onChange={(event) =>
              update("quality", event.target.value as SettingsState["quality"])
            }
          >
            <option value="high">High</option>
            <option value="balanced">Balanced</option>
            <option value="low">Low</option>
          </select>
        </label>
      </div>
    </div>
  );
}
