import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <main className="landing-page">
      <div className="landing-stars" aria-hidden="true" />
      <div className="landing-grid">
        <section className="landing-copy" aria-labelledby="landing-title">
          <p className="landing-kicker">PORTFOLIO SYSTEM / 2026</p>
          <h1 id="landing-title">
            <span>Sai</span> Likhitha
          </h1>
          <p className="landing-role">
            B.Tech Artificial Intelligence and Data Science
          </p>
          <p className="landing-institution">
            Vishnu Institute of Technology, Bhimavaram
          </p>
          <p className="landing-tagline">
            A universe of ideas. An operating system of possibilities.
          </p>

          <nav className="landing-actions" aria-label="Primary portfolio actions">
            <Link className="landing-link ui-button ui-button-primary" to="/universe">
              Enter My Universe
            </Link>
            <Link className="landing-link ui-button ui-button-secondary" to="/resume">
              View Resume
            </Link>
          </nav>
        </section>

        <aside className="landing-profile" aria-label="Portrait of Sai Likhitha">
          <div className="profile-orbit profile-orbit-one" aria-hidden="true" />
          <div className="profile-orbit profile-orbit-two" aria-hidden="true" />
          <div className="profile-frame">
            <img
              src="/assets/images/profile/likhitha-profile.jpg"
              alt="Sai Likhitha"
              width="1161"
              height="1354"
            />
          </div>
          <div className="profile-status">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            Portfolio online
          </div>
        </aside>
      </div>
    </main>
  );
}
