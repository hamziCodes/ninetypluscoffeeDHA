import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const Route = createFileRoute("/coffee")({
  head: () => ({
    meta: [
      { title: "Our Coffee — Ninety Plus" },
      { name: "description", content: "90 points or we don't serve it. Single origins, blends, brewing guides." },
      { property: "og:title", content: "Our Coffee — Ninety Plus" },
      { property: "og:description", content: "Specialty grade. Sourced. Brewed." },
    ],
  }),
  component: CoffeePage,
});

const origins = [
  { country: "Ethiopia", region: "Yirgacheffe", coords: "06.16° N / 38.20° E", elev: 92, notes: "Jasmine, bergamot, lemon zest. Bright, tea-like body. Best as filter.", bg: "var(--np-green)", fg: "var(--np-cream)" },
  { country: "Panama", region: "Boquete (Geisha)", coords: "08.78° N / 82.43° W", elev: 88, notes: "White peach, honeysuckle, raw honey. Delicate. Reserve as pour over.", bg: "var(--np-cream)", fg: "var(--np-charcoal)" },
  { country: "Colombia", region: "Huila", coords: "02.53° N / 75.78° W", elev: 78, notes: "Caramel, milk chocolate, red apple. Classic, balanced, espresso-ready.", bg: "var(--np-charcoal)", fg: "var(--np-cream)" },
];

const guides = [
  { name: "V60 Pour Over", ratio: "1 : 16", temp: "94°C", time: "3:00", grind: "Medium-fine" },
  { name: "AeroPress", ratio: "1 : 14", temp: "85°C", time: "2:00", grind: "Medium" },
  { name: "French Press", ratio: "1 : 15", temp: "96°C", time: "4:00", grind: "Coarse" },
  { name: "Espresso", ratio: "1 : 2", temp: "93°C", time: "0:28", grind: "Fine" },
  { name: "Chemex", ratio: "1 : 17", temp: "94°C", time: "4:30", grind: "Medium-coarse" },
];

function CoffeePage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="page">
      {/* HERO */}
      <section style={{ background: "var(--np-green)", padding: "20vw 6% 10vw", position: "relative" }}>
        <h1 className="font-display italic" style={{ fontSize: "6vw", color: "var(--np-gold)", margin: 0, lineHeight: 1.05, maxWidth: "90%" }}>
          90 points. Or we don't serve it.
        </h1>
      </section>

      {/* WHAT 90+ MEANS */}
      <section style={{ background: "var(--np-cream)", padding: "10vw 6%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        <div>
          <div className="eyebrow">WHAT 90+ MEANS</div>
          <h2 className="font-serif" style={{ fontSize: 40, margin: "16px 0 24px", color: "var(--np-charcoal)", fontWeight: 600, lineHeight: 1.15 }}>
            A scoring scale, taken seriously.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--np-charcoal)", opacity: 0.8 }}>
            The Specialty Coffee Association scores green coffee on a 100-point scale. Anything above 80 is "specialty." Above 85 is rare. Above 90 is exceptional — the top fraction of a percent of coffee grown anywhere on earth.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--np-charcoal)", opacity: 0.8 }}>
            We named the shop after that line. Everything we pour is 90 points or higher, sourced direct from producers we trust, roasted to honor the bean, brewed by people who can taste the difference.
          </p>
        </div>
        <aside style={{ borderLeft: "3px solid var(--np-terracotta)", padding: "24px 28px", background: "var(--np-white)" }}>
          <p className="font-serif italic" style={{ fontSize: 22, lineHeight: 1.5, color: "var(--np-charcoal)", margin: 0 }}>
            "We source from top farms — inspired by the legendary Ninety Plus Coffee estates of Panama and Ethiopia."
          </p>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--np-charcoal)", textTransform: "uppercase", opacity: 0.6, marginTop: 16 }}>
            — Sourcing principle
          </div>
        </aside>
      </section>

      {/* ORIGINS */}
      <section style={{ background: "var(--np-cream)", padding: "0 6% 12vw" }}>
        <div className="eyebrow">CURRENT ORIGINS</div>
        <h2 className="font-display" style={{ fontSize: "5vw", margin: "16px 0 48px", color: "var(--np-charcoal)" }}>
          Three estates, <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>right now.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "var(--np-mist)", border: "1px solid var(--np-mist)" }}>
          {origins.map((o, i) => (
            <article key={i} style={{ background: o.bg, color: o.fg, padding: "40px 32px 48px", minHeight: 420 + i * 30 }}>
              <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)", textTransform: "uppercase" }}>{o.coords}</div>
              <h3 className="font-display" style={{ fontSize: 44, margin: "20px 0 4px", lineHeight: 1 }}>{o.country}</h3>
              <div className="font-serif italic" style={{ fontSize: 18, opacity: 0.75 }}>{o.region}</div>
              <p style={{ fontSize: 15, lineHeight: 1.7, marginTop: 24, opacity: 0.85 }}>{o.notes}</p>
              <div style={{ marginTop: 40 }}>
                <div className="font-mono" style={{ fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", opacity: 0.6 }}>SCORE</div>
                <div style={{ marginTop: 6, height: 4, background: "rgba(255,255,255,0.15)", position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, width: `${o.elev}%`, background: "var(--np-gold)" }} />
                </div>
                <div className="font-mono" style={{ fontSize: 12, marginTop: 6 }}>{o.elev} / 100</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BREWING GUIDE */}
      <section style={{ background: "var(--np-cream)", padding: "10vw 6% 14vw" }}>
        <div className="eyebrow">BREWING GUIDE</div>
        <h2 className="font-display" style={{ fontSize: "5vw", margin: "16px 0 48px", color: "var(--np-charcoal)" }}>
          How we <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>actually brew.</span>
        </h2>
        <div>
          {guides.map((g, i) => (
            <div key={g.name} style={{ borderTop: i === 0 ? "1px solid var(--np-charcoal)" : "1px solid var(--np-mist)" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "28px 0", textAlign: "left" }}
                aria-expanded={open === i}
              >
                <span className="font-serif" style={{ fontSize: 28, color: "var(--np-charcoal)", fontWeight: 600 }}>{g.name}</span>
                {open === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <div
                style={{
                  maxHeight: open === i ? 400 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.5s ease",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, padding: "0 0 32px" }}>
                  {([["RATIO", g.ratio], ["TEMP", g.temp], ["TIME", g.time], ["GRIND", g.grind]] as const).map(([k, v]) => (
                    <div key={k}>
                      <div className="font-mono" style={{ fontSize: 10, letterSpacing: "0.3em", color: "var(--np-gold)", textTransform: "uppercase" }}>{k}</div>
                      <div className="font-mono" style={{ fontSize: 22, color: "var(--np-charcoal)", marginTop: 8 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
