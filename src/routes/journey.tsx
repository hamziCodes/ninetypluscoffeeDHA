import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HorizontalScroll } from "@/components/np/HorizontalScroll";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "The Build Journey — Ninety Plus Coffee" },
      { name: "description", content: "Every demolition, design choice, cost, and setback. We're building Ninety Plus in public." },
      { property: "og:title", content: "The Build Journey — Ninety Plus Coffee" },
      { property: "og:description", content: "Built in public. Every rupee, every reel." },
    ],
  }),
  component: JourneyPage,
});

type Cat = "All" | "Demolition" | "Design" | "Costs" | "Setbacks" | "Updates";
const tabs: Cat[] = ["All", "Demolition", "Design", "Costs", "Setbacks", "Updates"];

const milestones: { cat: Exclude<Cat, "All">; label: string; title: string; body: string; date: string }[] = [
  { cat: "Demolition", date: "FEB 2026", label: "01 — DEMOLITION", title: "Ceiling, gone.", body: "First swing of the sledgehammer. The drop ceiling came down to expose the real height — and it changed every plan we had." },
  { cat: "Design", date: "FEB 2026", label: "02 — DESIGN", title: "The counter is everything.", body: "We redesigned the bar three times. The depth, the height, the sightline to the espresso machine — all of it matters." },
  { cat: "Costs", date: "MAR 2026", label: "03 — COSTS", title: "What it actually costs.", body: "Demolition: ₨ 280k. Electrical rewire: ₨ 420k. Espresso machine: ₨ 1.8M. We post every invoice." },
  { cat: "Setbacks", date: "MAR 2026", label: "04 — SETBACK", title: "Marble arrived broken.", body: "Two slabs cracked in transport. A week of delay. We filmed the unboxing — and the call with the supplier." },
  { cat: "Updates", date: "APR 2026", label: "05 — UPDATE", title: "Lights are up.", body: "Brass pendants over the bar. Warm LEDs in the seating zone. The space finally has a mood." },
  { cat: "Design", date: "APR 2026", label: "06 — DESIGN", title: "Plants matter.", body: "We sourced six large planters from a local nursery. The room breathes differently with them in it." },
  { cat: "Costs", date: "MAY 2026", label: "07 — COSTS", title: "Total spend to date.", body: "₨ 8.4M and counting. We're under budget by ~12%. We share the full sheet on Instagram." },
  { cat: "Updates", date: "MAY 2026", label: "08 — UPDATE", title: "First test brew.", body: "Ethiopia natural through the V60. The grinder is calibrated. The water is filtered. We're close." },
];

const costs = [
  { item: "Demolition & Site Prep", value: 28 },
  { item: "Electrical & Plumbing", value: 42 },
  { item: "Espresso Machine (La Marzocco)", value: 90 },
  { item: "Grinders & Brew Bar", value: 55 },
  { item: "Interior Finishes", value: 70 },
  { item: "Furniture & Seating", value: 48 },
  { item: "Lighting & Fixtures", value: 22 },
  { item: "Branding & Signage", value: 18 },
];

function JourneyPage() {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? milestones : milestones.filter((m) => m.cat === active);
  const costsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(costsRef.current?.querySelectorAll("[data-bar]") ?? [], {
        scaleX: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: costsRef.current, start: "top 75%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page">
      <section style={{ background: "var(--np-cream)", padding: "20vw 6% 6vw" }}>
        <div className="eyebrow">THE BUILD JOURNEY</div>
        <h1 className="font-display" style={{ fontSize: "8vw", lineHeight: 0.95, margin: "20px 0 0", color: "var(--np-charcoal)" }}>
          We built this <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>in public.</span>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 560, marginTop: 32, color: "var(--np-charcoal)", opacity: 0.75 }}>
          Every demolition reel, every cost spreadsheet, every late-night fix. Watch a café get built without filters, follow along on Instagram, and learn the real ins and outs of opening in Pakistan.
        </p>
      </section>

      {/* TABS */}
      <div style={{ position: "sticky", top: 60, zIndex: 50, background: "var(--np-cream)", borderTop: "1px solid var(--np-mist)", borderBottom: "1px solid var(--np-mist)", padding: "16px 6%", display: "flex", gap: 24, overflowX: "auto" }} className="no-scrollbar">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className="font-mono"
            style={{
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: active === t ? "var(--np-charcoal)" : "var(--np-charcoal)",
              opacity: active === t ? 1 : 0.4,
              borderBottom: active === t ? "1px solid var(--np-gold)" : "1px solid transparent",
              paddingBottom: 6,
              transition: "opacity 0.3s, border-color 0.3s",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* HORIZONTAL TIMELINE */}
      <div style={{ background: "var(--np-charcoal)", padding: "60px 6% 20px" }}>
        <div className="eyebrow" style={{ color: "var(--np-gold)" }}>SCROLL ↓ TO ADVANCE →</div>
      </div>
      <HorizontalScroll key={active}>
        <div style={{ width: "8vw", flexShrink: 0, background: "var(--np-charcoal)" }} />
        {filtered.map((m, i) => {
          const dark = i % 2 === 0;
          const bg = dark ? "var(--np-green)" : "var(--np-cream)";
          const fg = dark ? "var(--np-cream)" : "var(--np-charcoal)";
          return (
            <article key={`${active}-${i}`} style={{ width: "70vw", flexShrink: 0, background: bg, color: fg, display: "grid", gridTemplateRows: "1fr auto", borderRight: "1px solid var(--np-charcoal)" }}>
              <div style={{ position: "relative", overflow: "hidden", background: `linear-gradient(135deg, ${dark ? "#0e2a23" : "#e8e2d4"} 0%, ${bg} 100%)` }}>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 30% 70%, var(--np-gold) 0%, transparent 50%)`, opacity: 0.12 }} />
                <div style={{ position: "absolute", bottom: 32, left: 40, fontFamily: "var(--font-serif)", fontSize: "14vw", fontStyle: "italic", opacity: 0.08, fontWeight: 600 }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div style={{ padding: "40px 48px", borderTop: `1px solid ${dark ? "var(--np-gold)" : "var(--np-charcoal)"}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>{m.label}</div>
                  <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", opacity: 0.6 }}>{m.date}</div>
                </div>
                <h3 className="font-serif" style={{ fontSize: 40, margin: "12px 0 12px", lineHeight: 1.05, fontWeight: 600 }}>{m.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 560, opacity: 0.85 }}>{m.body}</p>
              </div>
            </article>
          );
        })}
        <div style={{ width: "8vw", flexShrink: 0, background: "var(--np-charcoal)" }} />
      </HorizontalScroll>

      {/* COSTS */}
      <section ref={costsRef} style={{ background: "var(--np-cream)", padding: "10vw 6%" }}>
        <div className="eyebrow">FULL COST BREAKDOWN</div>
        <h2 className="font-serif" style={{ fontSize: 48, color: "var(--np-charcoal)", margin: "16px 0 8px", fontWeight: 600 }}>
          ₨ 8.4M, and counting.
        </h2>
        <p style={{ color: "var(--np-charcoal)", opacity: 0.7, maxWidth: 520, marginBottom: 56 }}>
          Approximate totals through May 2026. We post the full sheet — every invoice, every variance — on Instagram.
        </p>
        <div style={{ display: "grid", gap: 18 }}>
          {costs.map((c) => (
            <div key={c.item} style={{ display: "grid", gridTemplateColumns: "280px 1fr 80px", gap: 24, alignItems: "center" }}>
              <div className="font-serif" style={{ fontSize: 18, color: "var(--np-charcoal)" }}>{c.item}</div>
              <div style={{ height: 28, background: "var(--np-mist)", position: "relative", overflow: "hidden" }}>
                <div data-bar style={{ height: "100%", width: `${c.value}%`, background: "var(--np-green)", transformOrigin: "left" }} />
              </div>
              <div className="font-mono" style={{ fontSize: 13, color: "var(--np-charcoal)", textAlign: "right" }}>{c.value}%</div>
            </div>
          ))}
        </div>
      </section>

      {/* REELS STRIP */}
      <section style={{ padding: "8vw 6% 14vw", background: "var(--np-cream)" }}>
        <div className="eyebrow">WATCH IT LIVE</div>
        <h3 className="font-display" style={{ fontSize: 40, margin: "16px 0 40px", color: "var(--np-charcoal)" }}>
          From the camera roll.
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ aspectRatio: "9 / 16", background: "var(--np-green)", color: "var(--np-cream)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <span className="font-mono" style={{ fontSize: 12, letterSpacing: "0.3em", color: "var(--np-gold)" }}>REEL 0{i}</span>
              <span style={{ position: "absolute", bottom: 16, left: 16, fontFamily: "var(--font-serif)", fontSize: 20, fontStyle: "italic" }}>@ninetyplus.pk</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
