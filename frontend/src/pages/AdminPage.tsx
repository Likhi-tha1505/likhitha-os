import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";
import { AdminResourcePanel } from "../features/admin/AdminResourcePanel";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: { client_id: string; callback: (response: { credential: string }) => void }) => void;
          renderButton: (element: HTMLElement, options: Record<string, string | number | boolean>) => void;
        };
      };
    };
  }
}

type AdminSession = {
  authenticated: boolean;
  email?: string;
  expiresAt?: number;
  role?: "ADMIN" | "VIEWER";
};

export default function AdminPage() {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
  const [session, setSession] = useState<AdminSession | null>(null);
  const [status, setStatus] = useState("Checking administrator session…");
  const [error, setError] = useState<string | null>(null);
  const [module, setModule] = useState("overview");
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch("/auth/admin/session", { credentials: "include" })
      .then(async (response) => {
        if (response.ok) setSession(await response.json());
        else setSession({ authenticated: false });
      })
      .catch(() => setSession({ authenticated: false }));
  }, []);

  useEffect(() => {
    if (session?.authenticated) {
      setStatus("Administrator session active");
      if (session.role === "ADMIN") {
        fetch("/api/admin/overview", { credentials: "include" })
          .then(async (response) => {
            if (response.ok) setCounts((await response.json()).counts);
          })
          .catch(() => undefined);
      }
      return;
    }
    if (!clientId || clientId.startsWith("REPLACE")) {
      setStatus("Google administrator identity is not configured.");
      return;
    }

    const scriptId = "google-identity-services";
    const initialize = () => {
      const google = window.google;
      const container = document.getElementById("google-admin-signin");
      if (!google || !container) return;
      google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response) => {
          setError(null);
          setStatus("Verifying administrator identity…");
          const login = await fetch("/auth/admin/login", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken: response.credential }),
          });
          const body = await login.json();
          if (!login.ok) {
            setError(body.error ?? "Administrator access denied.");
            setStatus("Access denied");
            return;
          }
          setSession({
            authenticated: true,
            expiresAt: body.expiresAt,
            role: body.role,
            email: body.email,
          });
        },
      });
      google.accounts.id.renderButton(container, {
        type: "standard",
        theme: "filled_black",
        size: "large",
        text: "signin_with",
      });
    };

    const existing = document.getElementById(scriptId);
    if (existing) {
      existing.addEventListener("load", initialize);
    } else {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.addEventListener("load", initialize);
      document.head.appendChild(script);
    }
  }, [clientId, session]);

  const logout = async () => {
    const csrf = await fetch("/auth/admin/csrf", { credentials: "include" });
    if (!csrf.ok) {
      setSession({ authenticated: false });
      return;
    }
    const { csrfToken } = await csrf.json();
    await fetch("/auth/admin/logout", {
      method: "POST",
      credentials: "include",
      headers: { "X-CSRF-Token": csrfToken },
    });
    setSession({ authenticated: false });
  };

  return (
    <main className="admin-page">
      <section className="admin-card" aria-labelledby="admin-title">
        <span className="ui-section-kicker">LIKHITHA.OS / Control Center</span>
        <h1 id="admin-title">Administrator access</h1>
        <p className="foundation-copy" role="status">{status}</p>
        {error && <p className="admin-error" role="alert">{error}</p>}

        {session?.authenticated ? (
          <div className="admin-dashboard">
            <div>
              <span>Session</span>
              <strong>{session.email ?? "Verified administrator"}</strong>
              <span>{session.role ?? "VIEWER"} privileges</span>
            </div>
            {session.role !== "ADMIN" ? (
              <div className="admin-viewer-notice">
                <div className="admin-error" role="alert">
                  You are signed in as a viewer. Public portfolio access remains available,
                  but content-management controls are disabled.
                </div>
                <Button variant="ghost" onClick={logout}>Logout</Button>
              </div>
            ) : (
              <>
                <nav aria-label="Control Center modules">
                  {[
                    ["overview", "Overview"],
                    ["projects", "Projects"],
                    ["experience", "Experience"],
                    ["skills", "Skills"],
                    ["education", "Education"],
                    ["achievements", "Achievements"],
                    ["certifications", "Certifications"],
                    ["profile", "About Me"],
                    ["contact", "Contact"],
                    ["media", "Media"],
                    ["resume", "Resume"],
                  ].map(([id, label]) => (
                    <Button
                      key={id}
                      variant={module === id ? "primary" : "secondary"}
                      onClick={() => setModule(id)}
                    >
                      {label}
                    </Button>
                  ))}
                  <Button variant="ghost" onClick={logout}>Logout</Button>
                </nav>

                {module === "overview" ? (
                  <div className="admin-overview">
                    {counts ? Object.entries(counts).map(([label, count]) => (
                      <article key={label}>
                        <strong>{count}</strong>
                        <span>{label}</span>
                      </article>
                    )) : <p>Loading content counts…</p>}
                  </div>
                ) : (
                  <AdminResourcePanel
                    title={
                      module === "achievements" ? "Achievement"
                        : module === "certifications" ? "Certification"
                          : module === "profile" ? "About Me"
                            : module.charAt(0).toUpperCase() + module.slice(1)
                    }
                    endpoint={
                      module as "projects" | "skills" | "education" | "achievements" | "experience" | "certifications" | "profile" | "contact" | "media" | "resume"
                    }
                  />
                )}
              </>
            )}
          </div>
        ) : (
          <>
            <div id="google-admin-signin" className="google-admin-signin" />
            <Link className="landing-link ui-button ui-button-secondary" to="/">
              Return to portfolio
            </Link>
          </>
        )}
      </section>
    </main>
  );
}
