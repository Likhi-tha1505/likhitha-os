import { Link } from "react-router-dom";
import { Card } from "../components/common/Card";

export default function ResumePage() {
  return (
    <main className="phase-route-page">
      <Card className="phase-route-card">
        <span className="ui-section-kicker">Resume Access</span>
        <h1>Resume pending publication</h1>
        <p className="foundation-copy">
          A verified PDF has not been approved and added to the public assets yet.
          No resume details are published from this page to prevent unverified
          information from appearing as final.
        </p>
        <nav className="landing-actions" aria-label="Resume fallback navigation">
          <Link className="landing-link ui-button ui-button-secondary" to="/">
            Return Home
          </Link>
          <Link className="landing-link ui-button ui-button-primary" to="/universe">
            Explore Universe
          </Link>
        </nav>
      </Card>
    </main>
  );
}
