import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/story", label: "Story" },
  { to: "/journey", label: "Journey" },
  { to: "/menu", label: "Menu" },
  { to: "/coffee", label: "Coffee" },
  { to: "/location", label: "Location" },
  { to: "/gallery", label: "Gallery" },
  { to: "/shop", label: "Shop" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wide, setWide] = useState(typeof window !== 'undefined' ? window.innerWidth >= 720 : true);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= 720);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "20px 6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: scrolled ? "rgba(248,244,237,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          transition: "background 0.3s, backdrop-filter 0.3s",
          mixBlendMode: scrolled ? "normal" : "difference",
        }}
      >
        <Link
          to="/"
          style={{ fontFamily: "var(--font-display)", fontSize: 22, color: scrolled ? "var(--np-charcoal)" : "var(--np-cream)" }}
        >
          Ninety <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>Plus.</span>
        </Link>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: scrolled ? "var(--np-charcoal)" : "var(--np-cream)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Menu size={18} /> Menu
        </button>
      </nav>

      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--np-charcoal)",
            zIndex: 200,
            padding: "40px 6%",
            display: "flex",
            flexDirection: "column",
            animation: "fadeIn 0.2s ease",
            boxSizing: "border-box",
            maxHeight: "100vh",
            paddingBottom: 24,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--np-cream)" }}>
              Ninety <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>Plus.</span>
            </span>

            <button onClick={() => setOpen(false)} aria-label="Close menu" style={{ color: "var(--np-cream)" }}>
              <X size={20} />
            </button>
          </div>

          <div style={{ flex: 1, minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch", paddingRight: 8 }}>
            <div style={{ maxWidth: 920, margin: '0 auto' }}>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: wide ? "1fr 1fr" : "1fr", gap: wide ? 18 : 12 }}>
              {links.map((l, i) => (
                <li key={l.to} style={{ padding: '8px 0' }}>
                  <Link
                    to={l.to}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: wide ? "clamp(20px, 4.5vw, 36px)" : "clamp(18px, 5vw, 28px)",
                      color: location.pathname === l.to ? "var(--np-gold)" : "var(--np-cream)",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      whiteSpace: "normal",
                      overflowWrap: "break-word",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--np-gold)", opacity: 0.6, width: 28 }}>{`0${i + 1}`}</span>
                    <span className="link-underline">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            </div>
          </div>

          <div style={{ marginTop: "auto", paddingTop: 40, display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.2em", color: "var(--np-mist)", textTransform: "uppercase" }}>
            <span>DHA Phase II · Islamabad</span>
            <span>@ninetyplus.pk</span>
          </div>
        </div>
      )}
    </>
  );
}
