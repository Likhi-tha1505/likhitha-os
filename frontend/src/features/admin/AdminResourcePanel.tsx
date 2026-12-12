import { useEffect, useState } from "react";
import { Button } from "../../components/common/Button";

type AdminResourcePanelProps = {
  title: string;
  endpoint: "projects" | "skills" | "education" | "achievements" | "experience" | "certifications" | "profile" | "contact" | "media" | "resume";
};

type ContentRecord = Record<string, unknown> & { id: string };

async function csrfHeaders(method: string): Promise<HeadersInit> {
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (method !== "GET") {
    const response = await fetch("/auth/admin/csrf", { credentials: "include" });
    if (response.ok) {
      const body = await response.json();
      headers["X-CSRF-Token"] = body.csrfToken;
    }
  }
  return headers;
}

export function AdminResourcePanel({
  title,
  endpoint,
}: AdminResourcePanelProps) {
  const [items, setItems] = useState<ContentRecord[]>([]);
  const [draft, setDraft] = useState("{}");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/${endpoint}`, { credentials: "include" });
      if (!response.ok) throw new Error(await response.text());
      setItems(await response.json());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load content.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [endpoint]);

  const save = async () => {
    setError(null);
    setMessage(null);
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(draft);
    } catch {
      setError("JSON is invalid.");
      return;
    }
    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `/api/admin/${endpoint}/${editingId}`
      : `/api/admin/${endpoint}`;
    try {
      const response = await fetch(url, {
        method,
        credentials: "include",
        headers: await csrfHeaders(method),
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "Save failed.");
      }
      setDraft("{}");
      setEditingId(null);
      setMessage("Saved successfully.");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Save failed.");
    }
  };

  const toggleMediaStatus = async (item: ContentRecord) => {
    const nextStatus = item.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setError(null);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/media/${item.id}/status`, {
        method: "POST",
        credentials: "include",
        headers: await csrfHeaders("POST"),
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) throw new Error("Status update failed.");
      setMessage(`Media marked as ${nextStatus}.`);
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Status update failed.");
    }
  };

  const edit = (item: ContentRecord) => {
    setEditingId(item.id);
    setDraft(JSON.stringify(item, null, 2));
  };

  const remove = async (item: ContentRecord) => {
    if (!window.confirm(`Delete this ${title.toLowerCase()} entry?`)) return;
    try {
      const response = await fetch(`/api/admin/${endpoint}/${item.id}`, {
        method: "DELETE",
        credentials: "include",
        headers: await csrfHeaders("DELETE"),
      });
      if (!response.ok) throw new Error("Delete failed.");
      setMessage("Deleted successfully.");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Delete failed.");
    }
  };

  const upload = async () => {
    if (!uploadFile) {
      setError("Choose a file before uploading.");
      return;
    }
    setUploading(true);
    setError(null);
    setMessage(null);
    try {
      const csrfResponse = await fetch("/auth/admin/csrf", {
        credentials: "include",
      });
      if (!csrfResponse.ok) throw new Error("Could not obtain a CSRF token.");
      const csrf = await csrfResponse.json();
      const form = new FormData();
      form.append("file", uploadFile);
      const response = await fetch(`/api/admin/${endpoint}`, {
        method: "POST",
        credentials: "include",
        headers: { "X-CSRF-Token": csrf.csrfToken },
        body: form,
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "Upload failed.");
      }
      setUploadFile(null);
      setMessage("Uploaded successfully.");
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="admin-resource-panel">
      <div className="admin-resource-heading">
        <h2>{title}</h2>
        <Button
          onClick={() => {
            setEditingId(null);
            setDraft("{}");
            setMessage(null);
          }}
        >
          Add {title}
        </Button>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {message && <p className="admin-success" role="status">{message}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="admin-resource-layout">
          {(endpoint === "media" || endpoint === "resume") && (
            <div className="admin-upload-panel">
              <label htmlFor={`admin-${endpoint}-upload`}>
                {endpoint === "resume" ? "Upload PDF resume" : "Upload media"}
              </label>
              <input
                id={`admin-${endpoint}-upload`}
                type="file"
                accept={endpoint === "resume"
                  ? "application/pdf"
                  : "image/jpeg,image/png,image/webp,application/pdf"}
                onChange={(event) => setUploadFile(event.target.files?.[0] ?? null)}
              />
              <Button
                type="button"
                disabled={uploading || !uploadFile}
                onClick={() => void upload()}
              >
                {uploading ? "Uploading…" : "Upload"}
              </Button>
            </div>
          )}
          <div className="admin-resource-list">
            {items.length === 0 && <p>No entries yet.</p>}
            {items.map((item) => (
              <article key={item.id}>
                <strong>{String(item.title ?? item.name ?? item.degree ?? item.label ?? item.organization ?? item.id)}</strong>
                <span>{String(item.status ?? "")}</span>
                <div>
                  {endpoint === "media" ? (
                    <Button variant="secondary" onClick={() => void toggleMediaStatus(item)}>
                      {item.status === "PUBLISHED" ? "Set Draft" : "Publish"}
                    </Button>
                  ) : endpoint !== "resume" ? (
                    <Button variant="secondary" onClick={() => edit(item)}>Edit</Button>
                  ) : null}
                  <Button variant="ghost" onClick={() => void remove(item)}>Delete</Button>
                </div>
              </article>
            ))}
          </div>
          {endpoint !== "media" && endpoint !== "resume" && <form
            className="admin-resource-form"
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
          >
            <label htmlFor="admin-json-draft">Content JSON</label>
            <textarea
              id="admin-json-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              spellCheck
            />
            <div className="admin-resource-actions">
              <Button type="submit">{editingId ? "Save changes" : "Create entry"}</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setEditingId(null);
                  setDraft("{}");
                }}
              >
                Cancel
              </Button>
            </div>
          </form>}
        </div>
      )}
    </div>
  );
}
