import { useEffect, useState } from "react";
import type { CharacterDialogue } from "./dialogue";

type SpeechBubbleProps = {
  dialogue: CharacterDialogue | null;
  reducedMotion: boolean;
  onClose: () => void;
  onSkip: () => void;
  onSuggestion: (suggestion: string) => void;
};

export function SpeechBubble({
  dialogue,
  reducedMotion,
  onClose,
  onSkip,
  onSuggestion,
}: SpeechBubbleProps) {
  const [loading, setLoading] = useState(true);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!dialogue) return;

    setLoading(true);
    setTyped("");
    const loadingTimer = window.setTimeout(() => {
      setLoading(false);
      if (reducedMotion) setTyped(dialogue.message);
    }, reducedMotion ? 0 : 260);

    return () => window.clearTimeout(loadingTimer);
  }, [dialogue, reducedMotion]);

  useEffect(() => {
    if (!dialogue || loading || reducedMotion || typed === dialogue.message) return;
    const timer = window.setTimeout(() => {
      setTyped((current) => dialogue.message.slice(0, current.length + 1));
    }, 18);
    return () => window.clearTimeout(timer);
  }, [dialogue, loading, reducedMotion, typed]);

  if (!dialogue) return null;

  return (
    <section className="character-speech" role="status" aria-live="polite">
      <div className="character-speech-pointer" aria-hidden="true" />
      <div className="character-speech-header">
        <span>Mini Likhitha</span>
        <button type="button" onClick={onClose} aria-label="Close speech bubble">
          ×
        </button>
      </div>
      {loading ? (
        <div className="character-loading" role="progressbar" aria-label="Preparing message">
          <span />
          <span />
          <span />
        </div>
      ) : (
        <p>{typed}</p>
      )}
      {!loading && (
        <div className="character-speech-actions">
          <button type="button" onClick={onSkip}>Skip explanation</button>
          {dialogue.suggestion && (
            <button
              type="button"
              onClick={() => onSuggestion(dialogue.suggestion!)}
            >
              Explore {dialogue.suggestion}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
