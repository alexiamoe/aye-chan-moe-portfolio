import Link from "next/link";

export const metadata = { title: "Page not found · Aye Chan Moe" };

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "var(--nav-h) var(--gutter) 40px",
        textAlign: "center",
      }}
    >
      <div>
        <p className="eyebrow">Error 404</p>
        <h1 className="display" style={{ fontSize: "clamp(56px, 9vw, 120px)", margin: "18px 0 12px" }}>
          Page not found
        </h1>
        <p style={{ color: "var(--ink-2)", margin: "0 0 28px" }}>This page doesn&rsquo;t exist, or it has moved.</p>
        <Link href="/" className="btn">
          Back to home <span className="arrow">→</span>
        </Link>
      </div>
    </main>
  );
}
