import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our Story — Ninety Plus Coffee" },
      { name: "description", content: "Brothers Ibraheem and Isa Hussain on building Islamabad's specialty coffee destination — in public." },
      { property: "og:title", content: "Our Story — Ninety Plus Coffee" },
      { property: "og:description", content: "The brothers, the brand, the why." },
    ],
  }),
  component: StoryPage,
});

const values = [
  { title: "Quality over quantity", body: "We'd rather brew one cup right than a hundred cups average. Every bean, every grind, every pour." },
  { title: "Full transparency", body: "Costs. Mistakes. Setbacks. We share it all on @ninetyplus.pk — because trust is built in public." },
  { title: "Community first", body: "A space where you can work for hours, meet a friend, or sit alone with a great cup. All welcome." },
  { title: "Continuous improvement", body: "The day we stop tasting, testing, and tweaking is the day we lose the plot. We never will." },
];

function StoryPage() {
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(valuesRef.current?.querySelectorAll("[data-value]") ?? [], {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: valuesRef.current, start: "top 70%" },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="page">
      {/* HERO SPLIT */}
      <section style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", position: "relative" }}>
        <div
          style={{
            background: "var(--np-green)",
            color: "var(--np-cream)",
            padding: "12vw 6%",
            clipPath: "polygon(0 0, 95% 0, 100% 100%, 0 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div className="eyebrow">OUR STORY</div>
          <h1 className="font-display italic" style={{ fontSize: "6vw", lineHeight: 1, margin: "20px 0 16px" }}>
            The Brothers
          </h1>
          <div className="font-serif" style={{ fontSize: 22, color: "var(--np-mist)" }}>
            Ibraheem &amp; Isa Hussain
          </div>
          <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", marginTop: 40, color: "var(--np-gold)", textTransform: "uppercase" }}>
            EST. 2026 · Located beside Giga Boutique Mall, DHA Phase II, Islamabad – with beautiful night views of the illuminated mall
          </div>
        </div>
        <div style={{ background: "var(--np-cream)", padding: "12vw 6%", display: "flex", alignItems: "center" }}>
          <div style={{ maxWidth: 520, fontSize: 17, lineHeight: 1.8, color: "var(--np-charcoal)" }}>
            <p style={{ marginTop: 0 }}>
              We are Ibraheem Hussain (<a className="link-underline text-gold" href="https://instagram.com/bizz.unleashed" target="_blank" rel="noreferrer">@bizz.unleashed</a>) and Isa Hussain (<a className="link-underline text-gold" href="https://instagram.com/isa_unscripted" target="_blank" rel="noreferrer">@isa_unscripted</a>).
            </p>
            <p>
              After years of reviewing food and coffee across Pakistan — eating in every café, ranking every espresso, calling out every average flat white — we decided to stop critiquing and start building. Ninety Plus is the shop we always wanted to walk into.
            </p>
            <p>
              Our mission is simple. Bring 90+ point specialty coffee to Islamabad. Treat sourcing, brewing, and the space itself as a craft. And do all of it transparently — every cost, every mistake, every win — so the city watches it happen.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES — sticky rotated label */}
      <section style={{ background: "var(--np-cream)", padding: "8vw 6%", display: "grid", gridTemplateColumns: "80px 1fr", gap: 60 }}>
        <div style={{ position: "sticky", top: 120, alignSelf: "start", height: 200 }}>
          <div className="rotated-label">VALUES</div>
        </div>
        <div ref={valuesRef}>
          {values.map((v) => (
            <div key={v.title} data-value style={{ borderTop: "1px solid var(--np-mist)", padding: "48px 0", display: "grid", gridTemplateColumns: "1fr 2fr", gap: 40, alignItems: "baseline" }}>
              <h3 className="font-serif" style={{ fontSize: 32, color: "var(--np-charcoal)", margin: 0, fontWeight: 600 }}>{v.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--np-charcoal)", opacity: 0.8, margin: 0 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOUNDER CARDS */}
      <section style={{ padding: "8vw 6% 14vw", background: "var(--np-cream)" }}>
        <div className="eyebrow" style={{ marginBottom: 40 }}>THE FOUNDERS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
          <FounderCard
            bg="var(--np-green)" fg="var(--np-cream)"
            handle="@bizz.unleashed"
            name="Ibraheem Hussain"
            role="Co-founder · Coffee Lead · Reviewer"
            quote="I review coffee for a living. Now I make it."
            body="Pakistan's most opinionated food and coffee voice — Ibraheem has tasted nearly every café in Islamabad and Lahore. That archive of disappointment is exactly why Ninety Plus exists."
          />
          <FounderCard
            bg="var(--np-cream)" fg="var(--np-charcoal)" offsetTop={60}
            handle="@isa_unscripted"
            name="Isa Hussain"
            role="Co-founder · Operations · Build Lead"
            quote="If it's worth opening, it's worth opening loudly."
            body="Isa runs the build — contractors, costs, supply chains, and the daily decisions that turn a stripped-down room into a space that means something. Every reel you've seen is him on camera."
          />
        </div>
      </section>
    </div>
  );
}

function FounderCard({ bg, fg, handle, name, role, quote, body, offsetTop = 0 }: { bg: string; fg: string; handle: string; name: string; role: string; quote: string; body: string; offsetTop?: number }) {
  return (
    <article
      style={{
        background: bg,
        color: fg,
        padding: "48px 40px 56px",
        marginTop: offsetTop,
        borderTop: "1px solid transparent",
        transition: "border-color 0.3s",
      }}
      className="founder-card"
      onMouseEnter={(e) => (e.currentTarget.style.borderTopColor = "var(--np-gold)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderTopColor = "transparent")}
    >
      <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)", textTransform: "uppercase" }}>{handle}</div>
      <div style={{ marginTop: 20, height: 320, background: bg === "var(--np-green)" ? "var(--np-green-deep)" : "var(--np-mist)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-serif)", fontSize: 120, fontStyle: "italic", opacity: 0.3 }}>
        {name.charAt(0)}H
      </div>
      <h3 className="font-display" style={{ fontSize: 36, margin: "24px 0 4px" }}>{name}</h3>
      <div className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", opacity: 0.7, textTransform: "uppercase" }}>{role}</div>
      <blockquote className="font-display italic" style={{ fontSize: 24, lineHeight: 1.3, margin: "32px 0 24px", padding: 0, borderLeft: `2px solid var(--np-gold)`, paddingLeft: 20 }}>
        "{quote}"
      </blockquote>
      <p style={{ fontSize: 15, lineHeight: 1.7, opacity: 0.85, margin: 0 }}>{body}</p>
    </article>
  );
}
