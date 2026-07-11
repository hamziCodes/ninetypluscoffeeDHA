import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MagneticButton } from "@/components/np/MagneticButton";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Ninety Plus Coffee Beans & Goods" },
      { name: "description", content: "Whole bean coffee, branded mugs, brewing bundles. Shipping after launch." },
      { property: "og:title", content: "Shop — Ninety Plus Coffee" },
      { property: "og:description", content: "Beans. Mugs. Gear." },
    ],
  }),
  component: ShopPage,
});

const products = [
  { id: "eth", name: "Ethiopia Natural — Whole Beans", variant: "250g / 500g", price: "Rs 2,400", bg: "var(--np-green)", fg: "var(--np-cream)" },
  { id: "pan", name: "Panama Geisha Blend", variant: "250g", price: "Rs 4,800", bg: "var(--np-cream)", fg: "var(--np-charcoal)", border: "1px solid var(--np-gold)" },
  { id: "col", name: "Colombia Huila — Espresso", variant: "250g / 500g", price: "Rs 2,200", bg: "var(--np-cream)", fg: "var(--np-charcoal)" },
  { id: "mug", name: "Ninety Plus Branded Mug", variant: "300ml ceramic", price: "Rs 1,800", bg: "var(--np-mist)", fg: "var(--np-charcoal)" },
  { id: "kit", name: "Brewing Equipment Bundle", variant: "V60 · Filters · Scale", price: "Rs 9,500", bg: "var(--np-charcoal)", fg: "var(--np-cream)" },
  { id: "tote", name: "Canvas Tote — Cream", variant: "Heavy canvas", price: "Rs 1,200", bg: "var(--np-cream)", fg: "var(--np-charcoal)" },
];

function ShopPage() {
  const [notify, setNotify] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [email, setEmail] = useState("");

  return (
    <div className="page" style={{ background: "var(--np-cream)" }}>
      <section style={{ padding: "20vw 6% 4vw" }}>
        <div className="eyebrow">THE SHOP</div>
        <h1 className="font-display" style={{ fontSize: "8vw", margin: "20px 0 0", lineHeight: 0.95, color: "var(--np-charcoal)" }}>
          Take some <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>home.</span>
        </h1>
        <p style={{ marginTop: 24, fontSize: 16, color: "var(--np-charcoal)", opacity: 0.7, maxWidth: 520 }}>
          We're opening the shop with launch. Drop your email on any item — you'll be first to know when it ships.
        </p>
      </section>

      <section style={{ padding: "0 6% 14vw" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
          {products.map((p) => (
            <article
              key={p.id}
              style={{
                background: p.bg,
                color: p.fg,
                border: p.border ?? "1px solid var(--np-mist)",
                padding: "32px 24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
                minHeight: 420,
              }}
            >
              <div style={{ aspectRatio: "1 / 1", background: p.bg === "var(--np-cream)" || p.bg === "var(--np-mist)" ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: 80, fontStyle: "italic", opacity: 0.4, fontWeight: 600 }}>
                  90+
                </div>
              </div>
              <div>
                <h3 className="font-serif" style={{ fontSize: 22, margin: "0 0 4px", fontWeight: 600, lineHeight: 1.2 }}>{p.name}</h3>
                <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", opacity: 0.6, textTransform: "uppercase" }}>{p.variant}</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{p.price}</div>
                {done.has(p.id) ? (
                  <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--np-gold)", textTransform: "uppercase" }}>NOTIFIED ✓</span>
                ) : notify === p.id ? (
                  <form
                    onSubmit={(e) => { e.preventDefault(); if (email) { setDone(new Set([...done, p.id])); setNotify(null); setEmail(""); } }}
                    style={{ display: "flex", gap: 8 }}
                  >
                    <input
                      autoFocus
                      type="email"
                      required
                      placeholder="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-label="Notify email"
                      style={{ borderBottom: `1px solid ${p.fg}`, padding: "4px 0", fontSize: 13, width: 140, color: p.fg }}
                    />
                    <button type="submit" className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--np-gold)" }}>OK</button>
                  </form>
                ) : (
                  <button
                    onClick={() => setNotify(p.id)}
                    className="font-mono link-underline"
                    style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase" }}
                  >
                    Notify Me →
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
