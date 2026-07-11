import { createFileRoute } from "@tanstack/react-router";
import { MagneticLink } from "@/components/np/MagneticButton";
import { Instagram, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Visit — Ninety Plus Coffee, DHA Phase II Islamabad" },
      { name: "description", content: "Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall. Hours, parking, WiFi, seating. Map and directions." },
      { property: "og:title", content: "Visit Us — Ninety Plus Coffee" },
      { property: "og:description", content: "Located beside Giga Boutique Mall, DHA Phase II, Islamabad. Opening soon." },
    ],
  }),
  component: LocationPage,
});

const hours = [
  { day: "MON — THU", time: "07:30 — 23:00" },
  { day: "FRI", time: "07:30 — 00:00" },
  { day: "SAT", time: "08:00 — 00:00" },
  { day: "SUN", time: "08:00 — 23:00" },
];

function LocationPage() {
  return (
    <div className="page">
      {/* HERO */}
      <section style={{ background: "var(--np-green)", padding: "20vw 6% 8vw", color: "var(--np-cream)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        <div>
          <div className="eyebrow">VISIT US</div>
          <h1 className="font-display" style={{ fontSize: "6vw", margin: "20px 0 32px", lineHeight: 1 }}>
            Located beside Giga Boutique Mall, <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>DHA Phase II.</span>
          </h1>
          <div style={{ fontSize: 20, lineHeight: 1.6 }}>
            Ninety Plus Specialty Coffee
            <br />
            Located beside Giga Boutique Mall, DHA Phase II, Islamabad
            <br />
            Pakistan
          </div>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)", marginTop: 32, textTransform: "uppercase" }}>
            OPENING SOON · SUMMER 2026
          </div>
          <div style={{ marginTop: 32 }}>
            <MagneticLink variant="gold" href="https://maps.google.com/?q=Giga+Boutique+Mall+DHA+Phase+II+Islamabad">Get Directions →</MagneticLink>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-end", textAlign: "right" }}>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>COORDINATES</div>
          <div className="font-mono" style={{ fontSize: "3vw", color: "var(--np-mist)", marginTop: 12, lineHeight: 1.2 }}>
            33.6844° N
            <br />
            73.0479° E
          </div>
        </div>
      </section>

      {/* INFO GRID */}
      <section style={{ background: "var(--np-cream)", padding: "8vw 6%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, border: "1px solid var(--np-mist)" }}>
          <div style={{ padding: "40px 32px", borderRight: "1px solid var(--np-mist)" }}>
            <div className="eyebrow">HOURS</div>
            <h3 className="font-serif" style={{ fontSize: 28, margin: "16px 0 24px", color: "var(--np-charcoal)", fontWeight: 600 }}>Opening Soon</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {hours.map((h) => (
                <div key={h.day} className="font-mono" style={{ fontSize: 12, letterSpacing: "0.15em", display: "flex", justifyContent: "space-between", color: "var(--np-charcoal)" }}>
                  <span>{h.day}</span>
                  <span style={{ color: "var(--np-gold)" }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: "40px 32px", borderRight: "1px solid var(--np-mist)" }}>
            <div className="eyebrow">THE SPACE</div>
            <h3 className="font-serif" style={{ fontSize: 28, margin: "16px 0 24px", color: "var(--np-charcoal)", fontWeight: 600 }}>Built for staying.</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              <li><strong>Parking</strong><div style={{ fontSize: 14, opacity: 0.7 }}>Open lot adjacent to the building.</div></li>
              <li><strong>WiFi</strong><div style={{ fontSize: 14, opacity: 0.7 }}>High-speed. Work freely.</div></li>
              <li><strong>Seating</strong><div style={{ fontSize: 14, opacity: 0.7 }}>Communal, counter, cozy corners + basement level.</div></li>
            </ul>
          </div>
          <div style={{ padding: "40px 32px" }}>
            <div className="eyebrow">CONTACT</div>
            <h3 className="font-serif" style={{ fontSize: 28, margin: "16px 0 24px", color: "var(--np-charcoal)", fontWeight: 600 }}>Get in touch.</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <a href="https://wa.me/923000000000" target="_blank" rel="noreferrer" className="link-underline" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15 }}>
                <MessageCircle size={18} /> WhatsApp
              </a>
              <a href="https://instagram.com/ninetyplus.pk" target="_blank" rel="noreferrer" className="link-underline" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15 }}>
                <Instagram size={18} /> @ninetyplus.pk
              </a>
            </div>
          </div>
        </div>

        {/* MAP */}
        <div style={{ marginTop: 32, border: "1px solid var(--np-mist)" }}>
          <iframe
            title="Ninety Plus Coffee — Giga Boutique Mall, DHA Phase II, Islamabad"
            src="https://www.google.com/maps?q=Giga+Boutique+Mall+DHA+Phase+II+Islamabad&output=embed"
            style={{ width: "100%", height: 400, border: "none", display: "block", filter: "grayscale(0.4) contrast(1.05)" }}
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
