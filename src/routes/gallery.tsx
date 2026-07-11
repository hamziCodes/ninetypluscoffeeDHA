import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Ninety Plus Coffee" },
      { name: "description", content: "Inside the build, the drinks, the team. The Ninety Plus gallery." },
      { property: "og:title", content: "Gallery — Ninety Plus Coffee" },
      { property: "og:description", content: "Interior. Drinks. Team. Build." },
    ],
  }),
  component: GalleryPage,
});

type Cat = "All" | "Interior" | "Drinks" | "Team" | "Build";
const tabs: Cat[] = ["All", "Interior", "Drinks", "Team", "Build"];

const items: { cat: Exclude<Cat, "All">; ratio: string; label: string; bg: string }[] = [
  { cat: "Build", ratio: "4 / 3", label: "Demo Day 01", bg: "var(--np-green)" },
  { cat: "Interior", ratio: "1 / 1", label: "Counter Mock", bg: "var(--np-mist)" },
  { cat: "Drinks", ratio: "3 / 4", label: "First Pour", bg: "var(--np-charcoal)" },
  { cat: "Team", ratio: "4 / 3", label: "Ibraheem & Isa", bg: "var(--np-terracotta)" },
  { cat: "Build", ratio: "3 / 4", label: "Ceiling Down", bg: "var(--np-green)" },
  { cat: "Interior", ratio: "4 / 3", label: "Pendant Test", bg: "var(--np-cream)" },
  { cat: "Drinks", ratio: "1 / 1", label: "V60 Setup", bg: "var(--np-gold)" },
  { cat: "Build", ratio: "4 / 3", label: "Floor Day", bg: "var(--np-charcoal)" },
  { cat: "Interior", ratio: "3 / 4", label: "Basement", bg: "var(--np-green)" },
  { cat: "Drinks", ratio: "4 / 3", label: "Latte Art", bg: "var(--np-mist)" },
  { cat: "Team", ratio: "1 / 1", label: "Barista 01", bg: "var(--np-cream)" },
  { cat: "Build", ratio: "3 / 4", label: "Marble Arrived", bg: "var(--np-terracotta)" },
];

function GalleryPage() {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? items : items.filter((it) => it.cat === active);

  return (
    <div className="page" style={{ background: "var(--np-cream)" }}>
      <section style={{ padding: "20vw 6% 4vw" }}>
        <div className="eyebrow">GALLERY</div>
        <h1 className="font-display" style={{ fontSize: "8vw", margin: "20px 0 0", lineHeight: 0.95, color: "var(--np-charcoal)" }}>
          What it <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>looks like.</span>
        </h1>
      </section>

      <div style={{ padding: "0 6% 32px", display: "flex", gap: 24, borderBottom: "1px solid var(--np-mist)", paddingBottom: 16, marginBottom: 32 }}>
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className="font-mono"
            style={{
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--np-charcoal)",
              opacity: active === t ? 1 : 0.4,
              borderBottom: active === t ? "1px solid var(--np-gold)" : "1px solid transparent",
              paddingBottom: 6,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: "0 6% 14vw", columns: 3, columnGap: 2 }} className="gallery-grid">
        {filtered.map((it, i) => (
          <a
            key={`${active}-${i}`}
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              display: "block",
              marginBottom: 2,
              breakInside: "avoid",
              aspectRatio: it.ratio,
              background: it.bg,
              filter: "grayscale(0.2) brightness(0.95)",
              transition: "filter 0.6s",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = "grayscale(0) brightness(1)")}
            onMouseLeave={(e) => (e.currentTarget.style.filter = "grayscale(0.2) brightness(0.95)")}
          >
            <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 70% 30%, var(--np-gold) 0%, transparent 50%)`, opacity: 0.15 }} />
            <div style={{ position: "absolute", bottom: 12, left: 14, fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.2em", color: "var(--np-cream)", textTransform: "uppercase", mixBlendMode: "difference" }}>
              {it.label}
            </div>
          </a>
        ))}
      </div>
      <style>{`@media (max-width: 900px) { .gallery-grid { columns: 2 !important; } } @media (max-width: 560px) { .gallery-grid { columns: 1 !important; } }`}</style>
    </div>
  );
}
