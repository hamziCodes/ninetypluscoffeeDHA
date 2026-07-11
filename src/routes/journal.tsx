import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Ninety Plus Coffee" },
      { name: "description", content: "Behind the build, brewing education, and notes from F-10. The Ninety Plus journal." },
      { property: "og:title", content: "Journal — Ninety Plus Coffee" },
      { property: "og:description", content: "Build notes, coffee education, opening stories." },
    ],
  }),
  component: JournalPage,
});

const featured = {
  date: "MAY 28, 2026",
  title: "Behind the Build: What it actually costs to open a café in Pakistan",
  excerpt: "A full P&L breakdown — every rupee from demolition to grinder calibration. The number that surprised us, the line item we underestimated by 40%, and what we'd do differently if we did it again.",
  read: "12 min read",
};

const posts = [
  { date: "MAY 21, 2026", title: "Why we chose F-10 over Blue Area proper", excerpt: "Foot traffic isn't the only metric. Here's how we picked the corner that picked us.", read: "6 min" },
  { date: "MAY 14, 2026", title: "Specialty coffee in Pakistan: where we actually are", excerpt: "A short, opinionated map of every shop we'd send a friend to in Islamabad, Lahore, and Karachi.", read: "9 min" },
  { date: "MAY 07, 2026", title: "Choosing the espresso machine", excerpt: "Why we went La Marzocco. What we tried first. What it cost. What it's actually worth.", read: "7 min" },
  { date: "APR 30, 2026", title: "Dialling in: the first month of practice", excerpt: "Two brothers, a bag of beans, and 400 espresso shots a week. Notes from the cupping table.", read: "5 min" },
  { date: "APR 23, 2026", title: "Marble, contractor delays, and patience", excerpt: "Building in Pakistan teaches you a lot about timelines. We talk about all of them.", read: "8 min" },
  { date: "APR 16, 2026", title: "What 'specialty' actually means", excerpt: "The 100-point SCA scale, demystified. Why most cafés don't qualify, and why we insist.", read: "6 min" },
];

function JournalPage() {
  return (
    <div className="page" style={{ background: "var(--np-cream)" }}>
      <section style={{ padding: "20vw 6% 4vw" }}>
        <div className="eyebrow">THE JOURNAL</div>
        <h1 className="font-display" style={{ fontSize: "8vw", margin: "20px 0 0", lineHeight: 0.95, color: "var(--np-charcoal)" }}>
          Notes from the <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>build.</span>
        </h1>
      </section>

      {/* FEATURED */}
      <section style={{ padding: "0 6% 8vw" }}>
        <article style={{ borderTop: "1px solid var(--np-charcoal)", borderBottom: "1px solid var(--np-mist)", padding: "48px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>{featured.date}</span>
            <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.2em", opacity: 0.5, textTransform: "uppercase" }}>{featured.read}</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 48, lineHeight: 1.05, margin: "20px 0 24px", color: "var(--np-charcoal)", maxWidth: 900 }}>
            {featured.title}
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, maxWidth: 720, color: "var(--np-charcoal)", opacity: 0.8 }}>{featured.excerpt}</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="link-underline" style={{ display: "inline-block", marginTop: 24, fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.2em", color: "var(--np-charcoal)", textTransform: "uppercase" }}>
            Read the full post →
          </a>
        </article>
      </section>

      {/* GRID */}
      <section style={{ padding: "0 6% 14vw" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {posts.slice(0, 3).map((p, i) => (
              <article key={i} style={{ borderTop: "1px solid var(--np-mist)", padding: "32px 0" }}>
                <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>{p.date}</span>
                <h3 className="font-serif" style={{ fontSize: 32, margin: "12px 0 12px", color: "var(--np-charcoal)", fontWeight: 600, lineHeight: 1.15 }}>{p.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--np-charcoal)", opacity: 0.7, maxWidth: 640 }}>{p.excerpt}</p>
                <a href="#" onClick={(e) => e.preventDefault()} className="link-underline" style={{ display: "inline-block", marginTop: 12, fontSize: 13 }}>Read →</a>
              </article>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {posts.slice(3).map((p, i) => (
              <article key={i} style={{ borderTop: "1px solid var(--np-mist)", padding: "24px 0" }}>
                <span className="font-mono" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--np-gold)" }}>{p.date}</span>
                <h3 className="font-serif" style={{ fontSize: 22, margin: "8px 0 8px", color: "var(--np-charcoal)", fontWeight: 600, lineHeight: 1.2 }}>{p.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--np-charcoal)", opacity: 0.7 }}>{p.excerpt}</p>
                <a href="#" onClick={(e) => e.preventDefault()} className="link-underline" style={{ display: "inline-block", marginTop: 8, fontSize: 12 }}>Read →</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
