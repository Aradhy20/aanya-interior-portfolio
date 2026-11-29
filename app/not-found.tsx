import Link from "next/link";
import { Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      className="shell not-found-shell"
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "120px 24px"
      }}
    >
      <div className="eyebrow" style={{ justifyContent: "center" }}>
        <span className="eyebrow-dot" /> PAGE NOT FOUND <span className="eyebrow-line" />
      </div>
      <h1
        style={{
          font: "clamp(48px, 8vw, 84px)/1.05 var(--serif)",
          margin: "16px 0 20px",
          color: "var(--ink)"
        }}
      >
        Lost in <em>space.</em>
      </h1>
      <p
        style={{
          maxWidth: "480px",
          margin: "0 auto 36px",
          fontSize: "15px",
          lineHeight: "1.7",
          color: "var(--muted)"
        }}
      >
        The spatial design or page you are looking for does not exist or has been relocated.
        Explore Aanya Jain’s interior and industrial design portfolio below.
      </p>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/" className="button button-dark" style={{ textDecoration: "none" }}>
          <Home size={14} /> Return to Homepage
        </Link>
        <Link href="/#work" className="button button-light" style={{ textDecoration: "none" }}>
          <Compass size={14} /> View Selected Projects
        </Link>
      </div>
    </main>
  );
}
