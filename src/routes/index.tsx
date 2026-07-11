import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton, MagneticLink } from "@/components/np/MagneticButton";
import { HorizontalScroll } from "@/components/np/HorizontalScroll";
import { Plus, ArrowRight, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ninety Plus — Specialty Coffee, Islamabad" },
      { name: "description", content: "Born from frustration with average coffee in Islamabad. We're building Ninety Plus — a specialty-grade café located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall." },
      { property: "og:title", content: "Ninety Plus — Specialty Coffee, Islamabad" },
      { property: "og:description", content: "Specialty coffee. Built in public. Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall." },
    ],
  }),
  component: Home,
});

const journeyCards = [
  { label: "01 — DEMOLITION", title: "We tore it all down.", body: "The old ceiling, the old floors — everything that wasn't exceptional had to go.", bg: "var(--np-green)", fg: "var(--np-cream)" },
  { label: "02 — DESIGN", title: "Every detail is a decision.", body: "From pendant light placement to counter depth — chosen, not defaulted.", bg: "var(--np-cream)", fg: "var(--np-charcoal)" },
  { label: "03 — COSTS", title: "Full transparency.", body: "We share every rupee spent. No filters. Because honesty is our first product.", bg: "var(--np-green)", fg: "var(--np-cream)" },
  { label: "04 — SETBACKS", title: "Things went wrong.", body: "Supply delays, contractor issues. We documented all of it at @ninetyplus.pk.", bg: "var(--np-cream)", fg: "var(--np-charcoal)" },
  { label: "05 — OPENING SOON", title: "Almost there.", body: "Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall. Join the waitlist for your first cup.", bg: "var(--np-charcoal)", fg: "var(--np-cream)" },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const splitChars = (el: HTMLElement) => {
        const text = el.textContent || "";
        el.textContent = "";
        const spans: HTMLSpanElement[] = [];
        for (const ch of text) {
          const s = document.createElement("span");
          s.style.display = "inline-block";
          s.style.willChange = "transform, opacity";
          s.textContent = ch === " " ? "\u00A0" : ch;
          el.appendChild(s);
          spans.push(s);
        }
        return spans;
      };
      const h1a = heroRef.current?.querySelector<HTMLElement>("[data-split='1']");
      const h1b = heroRef.current?.querySelector<HTMLElement>("[data-split='2']");
      const allChars: HTMLSpanElement[] = [];
      if (h1a) allChars.push(...splitChars(h1a));
      if (h1b) allChars.push(...splitChars(h1b));
      gsap.from(allChars, { y: 120, opacity: 0, stagger: 0.04, duration: 1.2, ease: "expo.out" });
      gsap.from(heroRef.current?.querySelectorAll("[data-fade]") ?? [], { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: "expo.out", delay: 0.6 });

      gsap.from(manifestoRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: manifestoRef.current, start: "top 80%" },
      });

      gsap.from(statsRef.current?.querySelectorAll("[data-stat]") ?? [], {
        x: -40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: statsRef.current, start: "top 70%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page">
      {/* HERO */}
      <section
        ref={heroRef}
        style={{
          height: "100vh",
          background: "var(--np-green)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "0 6%",
        }}
      >
        {/* decorative ellipses */}
        <div aria-hidden style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "70vw", height: "70vw", borderRadius: "50%", background: "var(--np-gold)", opacity: 0.06, filter: "blur(2px)" }} />
        <div aria-hidden style={{ position: "absolute", bottom: "-30%", right: "-25%", width: "60vw", height: "60vw", borderRadius: "50%", background: "var(--np-gold)", opacity: 0.06 }} />

        {/* huge decorative 90+ */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            right: "-4vw",
            top: "10%",
            fontFamily: "var(--font-serif)",
            fontWeight: 600,
            fontSize: "28vw",
            color: "var(--np-green-deep)",
            lineHeight: 1,
            zIndex: 0,
            userSelect: "none",
          }}
        >
          90+
        </div>

        <div style={{ width: "60%", position: "relative", zIndex: 2 }}>
          <div data-fade className="eyebrow">SPECIALTY COFFEE — ISLAMABAD</div>
          <h1 style={{ margin: "24px 0 0", lineHeight: 0.95 }}>
            <span data-split="1" className="font-display" style={{ display: "block", fontSize: "11vw", color: "var(--np-cream)" }}>
              Ninety
            </span>
            <span data-split="2" className="font-display italic" style={{ display: "block", fontSize: "11vw", color: "var(--np-gold)" }}>
              Plus.
            </span>
          </h1>
          <p data-fade style={{ marginTop: 28, maxWidth: 480, fontSize: 18, lineHeight: 1.6, color: "var(--np-mist)" }}>
            Born from frustration with average coffee in Islamabad. We're building something different — and doing it live.
          </p>
          <div data-fade style={{ marginTop: 36, display: "flex", gap: 16, flexWrap: "wrap" }}>
            <MagneticLink variant="gold" to="/contact">Join Waitlist</MagneticLink>
            <MagneticLink variant="ghost" to="/journey">Watch Journey <ArrowRight size={16} /></MagneticLink>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section
        ref={manifestoRef}
        style={{ background: "var(--np-cream)", padding: "12vw 6% 8vw" }}
      >
        <p className="font-display italic" style={{ fontSize: "4.5vw", lineHeight: 1.15, color: "var(--np-charcoal)", margin: 0 }}>
          Tired of{" "}
          <span
            style={{
              textDecorationLine: "line-through",
              textDecorationColor: "var(--np-gold)",
              textDecorationThickness: "3px",
            }}
          >
            average
          </span>{" "}
          coffee in Islamabad? So were we.
        </p>
        <div style={{ textAlign: "right", marginTop: 32 }}>
          <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--np-charcoal)", textTransform: "uppercase", opacity: 0.6 }}>
            — Ibraheem &amp; Isa Hussain, Founders
          </span>
        </div>
      </section>

      {/* WHY US — asymmetric */}
      <section style={{ background: "var(--np-cream)", padding: "6vw 6% 12vw", display: "grid", gridTemplateColumns: "80px 1fr", gap: 60, position: "relative" }}>
        <div style={{ position: "sticky", top: 120, alignSelf: "start", height: 200 }}>
          <div className="rotated-label">WHY US</div>
        </div>
        <div ref={statsRef} style={{ paddingTop: 80 }}>
          {[
            { num: "90+", label: "Specialty Score Standard", body: "Coffee scored 90 points or above on the Specialty Coffee Association scale. If it doesn't make the cut, we don't serve it." },
            { num: "2", label: "Brothers. Critics. Builders.", body: "Ibraheem and Isa Hussain — years of reviewing food and coffee, now building the café they always wanted." },
            { num: "DHA", label: "DHA Phase II, Islamabad", body: "An open, light-filled space with high ceilings, communal tables, and a basement-level retreat." },
            { num: "0", label: "Compromises.", body: "On sourcing. On brewing. On the space itself. Quality over quantity, every time." },
          ].map((s) => (
            <div key={s.num} data-stat style={{ borderTop: "1px solid var(--np-green)", padding: "32px 0", display: "grid", gridTemplateColumns: "200px 1fr", gap: 40, alignItems: "baseline" }}>
              <div className="font-serif" style={{ fontSize: 72, color: "var(--np-green)", lineHeight: 0.9, fontWeight: 600 }}>{s.num}</div>
              <div>
                <div className="font-serif italic" style={{ fontSize: 22, color: "var(--np-charcoal)", marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 15, lineHeight: 1.6, color: "var(--np-charcoal)", opacity: 0.75 }}>{s.body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HORIZONTAL JOURNEY */}
      <div style={{ background: "var(--np-charcoal)", padding: "60px 6% 0" }}>
        <div className="eyebrow" style={{ color: "var(--np-gold)" }}>04 — THE JOURNEY</div>
        <h2 className="font-display" style={{ fontSize: "5vw", color: "var(--np-cream)", margin: "16px 0 40px", maxWidth: "70%" }}>
          We're building this <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>in public.</span>
        </h2>
      </div>
      <HorizontalScroll>
        <div style={{ width: "10vw", flexShrink: 0, background: "var(--np-charcoal)" }} />
        {journeyCards.map((c, i) => (
          <article
            key={i}
            style={{
              width: "85vw",
              flexShrink: 0,
              background: c.bg,
              color: c.fg,
              display: "grid",
              gridTemplateRows: "1fr auto",
              borderRight: "1px solid var(--np-charcoal)",
            }}
          >
            <div
              style={{
                background: `linear-gradient(135deg, ${c.bg === "var(--np-green)" ? "#0e2a23" : c.bg === "var(--np-cream)" ? "#e8e2d4" : "#0d0d0d"} 0%, ${c.bg} 100%)`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(circle at 70% 30%, var(--np-gold) 0%, transparent 40%)`,
                  opacity: 0.15,
                }}
              />
              <div style={{ position: "absolute", bottom: 24, left: 32, fontFamily: "var(--font-serif)", fontSize: "12vw", fontStyle: "italic", color: c.fg, opacity: 0.08, fontWeight: 600 }}>
                0{i + 1}
              </div>
            </div>
            <div style={{ padding: "40px 48px", borderTop: `1px solid ${c.bg === "var(--np-cream)" ? "var(--np-charcoal)" : "var(--np-gold)"}` }}>
              <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>{c.label}</div>
              <h3 className="font-serif" style={{ fontSize: 36, margin: "12px 0 12px", lineHeight: 1.1, fontWeight: 600 }}>{c.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, maxWidth: 520, opacity: 0.85 }}>{c.body}</p>
            </div>
          </article>
        ))}
        <div style={{ width: "10vw", flexShrink: 0, background: "var(--np-charcoal)" }} />
      </HorizontalScroll>
      <div style={{ background: "var(--np-charcoal)", padding: "40px 6% 80px", textAlign: "right" }}>
        <MagneticLink variant="ghost" to="/journey">Full Journey <ArrowRight size={16} /></MagneticLink>
      </div>

      {/* MENU TEASER */}
      <section style={{ padding: "12vw 6%", background: "var(--np-cream)" }}>
        <div className="eyebrow">05 — TASTE</div>
        <h2 className="font-display" style={{ fontSize: "5vw", margin: "16px 0 60px", color: "var(--np-charcoal)" }}>
          Built for <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>real coffee drinkers.</span>
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 2fr",
            gridTemplateRows: "320px 200px",
            gap: 1,
            background: "var(--np-mist)",
            border: "1px solid var(--np-mist)",
          }}
        >
          <MenuTile to="/menu" bg="var(--np-green)" fg="var(--np-cream)" col={1} row="1 / span 2" title="Espresso & Classics" size="48px" italic />
          <MenuTile to="/menu" bg="var(--np-cream)" fg="var(--np-charcoal)" col={2} row="1" title="Pour Over" />
          <MenuTile to="/menu" bg="var(--np-gold)" fg="var(--np-charcoal)" col={3} row="1" title="Cold Brew" />
          <MenuTile to="/menu" bg="var(--np-charcoal)" fg="var(--np-cream)" col={4} row="1 / span 2" title="Signature Drinks" size="56px" italic />
          <MenuTile to="/menu" bg="var(--np-mist)" fg="var(--np-charcoal)" col="2 / span 2" row="2" title="Non-Coffee" />
        </div>
      </section>

      {/* LOCATION BAR */}
      <section style={{ background: "var(--np-green)", padding: "0 6%", height: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div className="font-mono" style={{ fontSize: 12, letterSpacing: "0.15em", color: "var(--np-mist)" }}>
          33.6844° N, 73.0479° E — DHA Phase II, ISLAMABAD
        </div>
        <MagneticLink variant="gold" to="/location">Get Directions <ArrowUpRight size={16} /></MagneticLink>
      </section>

      {/* WAITLIST */}
      <Waitlist />

      {/* INSTAGRAM STRIP */}
      <section style={{ padding: "8vw 0 8vw 6%", background: "var(--np-cream)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingRight: "6%", marginBottom: 32 }}>
          <a href="https://instagram.com/ninetyplus.pk" target="_blank" rel="noreferrer" className="font-mono link-underline" style={{ fontSize: 14, letterSpacing: "0.15em", color: "var(--np-charcoal)" }}>
            @ninetyplus.pk
          </a>
          <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-charcoal)", opacity: 0.5, textTransform: "uppercase" }}>
            Live from DHA Phase II →
          </span>
        </div>
        <div className="no-scrollbar" style={{ display: "flex", gap: 2, overflowX: "auto", scrollSnapType: "x mandatory", paddingRight: "6%" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ flex: "0 0 320px", aspectRatio: "1 / 1", background: "var(--np-grey)", scrollSnapAlign: "start", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--np-charcoal)", opacity: 0.4 }}>
              <Plus size={32} strokeWidth={1} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function MenuTile({ to, bg, fg, col, row, title, size = "36px", italic = false }: { to: string; bg: string; fg: string; col: string | number; row: string | number; title: string; size?: string; italic?: boolean }) {
  return (
    <Link
      to={to}
      style={{
        gridColumn: typeof col === "number" ? `${col}` : col,
        gridRow: typeof row === "number" ? `${row}` : row,
        background: bg,
        color: fg,
        padding: 32,
        display: "flex",
        alignItems: "flex-end",
        position: "relative",
        overflow: "hidden",
        transition: "filter 0.4s",
      }}
      className="menu-tile"
    >
      <h3 className={italic ? "font-display italic" : "font-display"} style={{ fontSize: size, lineHeight: 1, margin: 0 }}>
        {title}
      </h3>
      <span style={{ position: "absolute", top: 24, right: 24, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.2em", opacity: 0.6, textTransform: "uppercase" }}>
        View →
      </span>
    </Link>
  );
}

function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <section style={{ background: "var(--np-cream)", padding: "12vw 6%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
      <h2 className="font-display italic" style={{ fontSize: "5vw", color: "var(--np-charcoal)", margin: 0, lineHeight: 1.05 }}>
        Be first through the door.
      </h2>
      {submitted ? (
        <div className="font-serif italic" style={{ fontSize: 32, color: "var(--np-green)" }}>You're on the list.</div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
          style={{ display: "flex", gap: 24, alignItems: "flex-end" }}
        >
          <input
            type="email"
            required
            aria-label="Email address"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-line"
          />
          <MagneticButton variant="gold" type="submit">Submit <ArrowRight size={16} /></MagneticButton>
        </form>
      )}
    </section>
  );
}
