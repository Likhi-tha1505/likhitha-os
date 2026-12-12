import { useState } from "react";
import { Button } from "../../components/common/Button";

type ChatMessage = {
  role: "assistant" | "user";
  content: string;
  suggestion?: "about" | "projects" | "skills" | "achievements" | "education" | "contact";
};

export function LikhiBotChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello, I’m LIKHI Bot. Ask me about Sai Likhitha's profile, education, skills, projects or available contact links.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async () => {
    const message = input.trim();
    if (message.length < 2 || loading) return;

    setInput("");
    setError(null);
    setMessages((current) => [...current, { role: "user", content: message }]);
    setLoading(true);

    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "LIKHI Bot could not respond.");
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: body.answer,
          suggestion: body.suggestion,
        },
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "LIKHI Bot is unavailable.");
    } finally {
      setLoading(false);
    }
  };

  const openSuggestion = (suggestion: NonNullable<ChatMessage["suggestion"]>) => {
    window.dispatchEvent(
      new CustomEvent("likhitha:open-app", {
        detail: suggestion,
      }),
    );
  };

  return (
    <div className="likhi-chat">
      <div className="likhi-chat-messages" role="log" aria-live="polite">
        {messages.map((message, index) => (
          <div
            className={`likhi-message likhi-message-${message.role}`}
            key={`${message.role}-${index}`}
          >
            <p>{message.content}</p>
            {message.suggestion && (
              <button
                type="button"
                className="likhi-suggestion"
                onClick={() => openSuggestion(message.suggestion!)}
              >
                Open {message.suggestion}
              </button>
            )}
          </div>
        ))}
        {loading && (
          <div className="likhi-message likhi-message-assistant" role="status">
            <div className="character-loading" aria-label="LIKHI Bot is thinking">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>
      {error && <p className="likhi-error" role="alert">{error}</p>}
      <form
        className="likhi-chat-form"
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        <label className="sr-only" htmlFor="likhi-chat-input">Message LIKHI Bot</label>
        <input
          id="likhi-chat-input"
          value={input}
          minLength={2}
          maxLength={1000}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about projects, skills or education"
        />
        <Button type="submit" disabled={loading || input.trim().length < 2}>
          Send
        </Button>
      </form>
    </div>
  );
}
