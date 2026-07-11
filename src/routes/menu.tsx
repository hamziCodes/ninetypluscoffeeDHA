import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Ninety Plus Coffee" },
      { name: "description", content: "Specialty espresso, pour over, signature drinks, cold brew, food, and non-coffee — the full Ninety Plus menu." },
      { property: "og:title", content: "Menu — Ninety Plus Coffee" },
      { property: "og:description", content: "Espresso. Pour over. Signatures. Done right." },
    ],
  }),
  component: MenuPage,
});

const categories: { id: string; name: string; items: { name: string; desc: string; price: string }[] }[] = [
  {
    id: "espresso",
    name: "Espresso & Classics",
    items: [
      { name: "Espresso", desc: "Single origin, dialled fresh every morning.", price: "350" },
      { name: "Americano", desc: "Double shot over hot water. Clean. Bright.", price: "450" },
      { name: "Flat White", desc: "Double ristretto, micro-foamed whole milk.", price: "550" },
      { name: "Cappuccino", desc: "Equal parts espresso, milk, and foam.", price: "550" },
      { name: "Latte", desc: "Smooth, milky, balanced. House standard.", price: "600" },
    ],
  },
  {
    id: "filter",
    name: "Filter & Brew Methods",
    items: [
      { name: "V60 Pour Over", desc: "Hand-poured, single origin. Choice of three rotating beans.", price: "650" },
      { name: "AeroPress", desc: "Full body, fast extraction. Great with naturals.", price: "600" },
      { name: "Batch Brew", desc: "Filter coffee, ready to pour. Refills available.", price: "500" },
      { name: "Chemex", desc: "Clean cup, thick paper filter, slow extraction.", price: "700" },
    ],
  },
  {
    id: "signature",
    name: "Signature Drinks",
    items: [
      { name: "Ninety Plus Latte", desc: "Double espresso, brown butter syrup, oat milk.", price: "750" },
      { name: "Islamabad Flat White", desc: "Local honey, cardamom, ristretto, foamed milk.", price: "700" },
      { name: "Margalla Mocha", desc: "Single origin dark chocolate, espresso, steamed milk.", price: "800" },
      { name: "Date & Pistachio Latte", desc: "House date paste, pistachio milk, espresso.", price: "850" },
    ],
  },
  {
    id: "cold",
    name: "Cold Coffee & Refreshers",
    items: [
      { name: "Cold Brew", desc: "Steeped 18 hours. Black, no ice dilution.", price: "650" },
      { name: "Nitro Cold Brew", desc: "Nitrogen-charged, cascading pour. Velvet body.", price: "750" },
      { name: "Iced Latte", desc: "Double shot, cold milk, served over ice.", price: "650" },
      { name: "Cold Signature", desc: "Rotating cold drink. Ask the bar.", price: "800" },
    ],
  },
  {
    id: "food",
    name: "Food & Pastries",
    items: [
      { name: "All-Butter Croissant", desc: "Laminated overnight, baked daily.", price: "450" },
      { name: "Banana Bread", desc: "Walnut, brown sugar, dense and moist.", price: "500" },
      { name: "Avocado Toast", desc: "Sourdough, smashed avocado, chili oil, lemon.", price: "950" },
      { name: "Seasonal Cake", desc: "Whatever the pastry team is most excited about.", price: "650" },
    ],
  },
  {
    id: "non-coffee",
    name: "Non-Coffee",
    items: [
      { name: "Matcha Latte", desc: "Ceremonial grade matcha, whisked, steamed milk.", price: "700" },
      { name: "Masala Chai", desc: "House blend, cardamom, clove, ginger, fresh milk.", price: "400" },
      { name: "Drinking Chocolate", desc: "Single origin 70% dark, melted into milk.", price: "650" },
      { name: "Seasonal", desc: "Whatever's in season. Just ask.", price: "—" },
    ],
  },
];

function MenuPage() {
  const [active, setActive] = useState(categories[0].id);
  const [showIndicator, setShowIndicator] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      setShowIndicator(window.scrollY < window.innerHeight * 0.5);
      let current = categories[0].id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = c.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="page" style={{ background: "var(--np-cream)" }}>
      <section style={{ padding: "20vw 6% 4vw" }}>
        <div className="eyebrow">THE MENU</div>
        <h1 className="font-display" style={{ fontSize: "8vw", margin: "20px 0 0", lineHeight: 0.95, color: "var(--np-charcoal)" }}>
          What we <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>pour.</span>
        </h1>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 80, padding: "0 6% 14vw", position: "relative" }}>
        {/* sticky nav */}
        <aside style={{ position: "sticky", top: 120, alignSelf: "start", height: "fit-content", borderTop: "1px solid var(--np-mist)", paddingTop: 24 }}>
          <div className="eyebrow" style={{ marginBottom: 24 }}>SECTIONS</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {categories.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="font-display italic"
                  style={{
                    fontSize: 26,
                    color: active === c.id ? "var(--np-charcoal)" : "var(--np-charcoal)",
                    opacity: active === c.id ? 1 : 0.4,
                    borderBottom: active === c.id ? "1px solid var(--np-gold)" : "1px solid transparent",
                    paddingBottom: 4,
                    display: "inline-block",
                    transition: "opacity 0.3s",
                  }}
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          {categories.map((c) => (
            <section key={c.id} id={c.id} style={{ paddingBottom: 80, marginBottom: 60 }}>
              <h2 className="font-serif" style={{ fontSize: 64, color: "var(--np-green)", textAlign: "right", margin: "0 0 40px", lineHeight: 1, fontWeight: 600 }}>
                {c.name}
              </h2>
              <div>
                {c.items.map((it, idx) => (
                  <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "baseline", padding: "20px 0", borderTop: idx === 0 ? "1px solid var(--np-charcoal)" : "1px solid var(--np-mist)" }}>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 500, color: "var(--np-charcoal)" }}>{it.name}</div>
                      <div style={{ fontSize: 13, color: "var(--np-charcoal)", opacity: 0.6, marginTop: 4 }}>{it.desc}</div>
                    </div>
                    <div className="font-mono" style={{ fontSize: 14, color: "var(--np-charcoal)" }}>
                      {it.price === "—" ? "—" : `Rs ${it.price}`}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* scroll indicator */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          right: 24,
          top: "50%",
          transform: "rotate(90deg) translateX(50%)",
          transformOrigin: "right center",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.4em",
          color: "var(--np-charcoal)",
          opacity: showIndicator ? 0.5 : 0,
          transition: "opacity 0.6s",
          pointerEvents: "none",
          zIndex: 40,
        }}
      >
        SCROLL TO EXPLORE
      </div>
    </div>
  );
}
