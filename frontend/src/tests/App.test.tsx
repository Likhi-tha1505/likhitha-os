import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppProviders } from "../app/AppProviders";

describe("LIKHITHA.OS foundation", () => {
  it("renders the landing identity and primary actions", async () => {
    render(<AppProviders />);
    expect(
      await screen.findByRole(
        "heading",
        { name: "Sai Likhitha" },
        { timeout: 10000 },
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Enter My Universe" })).toHaveAttribute(
      "href",
      "/universe",
    );
    expect(screen.getByRole("link", { name: "View Resume" })).toHaveAttribute(
      "href",
      "/resume",
    );
  });

  it("navigates to the universe fallback without blocking portfolio access", async () => {
    render(<AppProviders />);
    fireEvent.click(await screen.findByRole("link", { name: "Enter My Universe" }));
    expect(
      await screen.findByRole(
        "navigation",
        { name: "Portfolio planet navigation" },
        { timeout: 10000 },
      ),
    ).toBeInTheDocument();
    const projectsButton = document.querySelector<HTMLButtonElement>("#projects-planet");
    expect(projectsButton).not.toBeNull();
    if (!projectsButton) throw new Error("Projects planet button was not rendered");
    expect(projectsButton).toBeInTheDocument();
    expect(projectsButton).toHaveAttribute("id", "projects-planet");
    fireEvent.click(projectsButton);
    expect(screen.getByRole("button", { name: "Reset view" })).toBeInTheDocument();
    expect(
      await screen.findByRole("dialog", { name: "ProjectVerse" }),
    ).toBeInTheDocument();
    expect(screen.getByText("EUNOIA")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Repository" })).toHaveAttribute(
      "href",
      "https://github.com/Likhi-tha1505/EUNOIA-WEB",
    );
    fireEvent.click(screen.getByRole("button", { name: "Ask Mini" }));
    expect(screen.getByRole("complementary", { name: "Mini Likhitha interaction menu" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close character menu" }));
    expect(screen.queryByRole("complementary", { name: "Mini Likhitha interaction menu" })).not.toBeInTheDocument();
  }, 20000);

  it("provides a direct but honest resume status route", async () => {
    render(<AppProviders />);
    fireEvent.click(await screen.findByRole("link", { name: "View Resume" }));
    expect(
      await screen.findByRole(
        "heading",
        { name: "Resume pending publication" },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  }, 10000);

  it("renders the private admin access route without requiring visitor identity", async () => {
    window.history.replaceState({}, "", "/admin");
    render(<AppProviders />);
    expect(
      await screen.findByRole("heading", { name: "Administrator access" }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Logout" })).not.toBeInTheDocument();
  }, 10000);

  it("renders LIKHI Bot in the application dock", async () => {
    window.history.replaceState({}, "", "/universe");
    render(<AppProviders />);
    expect(
      await screen.findByRole(
        "button",
        { name: "LIKHI Bot" },
        { timeout: 10000 },
      ),
    ).toBeInTheDocument();
  }, 10000);

  it("renders optional recruiter quest and settings apps", async () => {
    window.history.replaceState({}, "", "/universe");
    render(<AppProviders />);
    const questButton = await screen.findByRole(
      "button",
      { name: "Recruiter Quest" },
      { timeout: 10000 },
    );
    fireEvent.click(questButton);
    expect(await screen.findByRole("dialog", { name: "Recruiter Quest" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Start quest" }));
    expect(screen.getByRole("button", { name: "Pause quest" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Settings" }));
    expect(await screen.findByRole("dialog", { name: "Settings" })).toBeInTheDocument();
  }, 15000);
});
