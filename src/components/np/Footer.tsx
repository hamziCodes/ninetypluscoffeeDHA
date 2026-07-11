import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";

const navLinks = [
  { to: "/story", label: "Our Story" },
  { to: "/journey", label: "The Journey" },
  { to: "/menu", label: "Menu" },
  { to: "/coffee", label: "Our Coffee" },
  { to: "/location", label: "Location" },
  { to: "/shop", label: "Shop" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--np-charcoal)",
        color: "var(--np-cream)",
        borderTop: "1px solid var(--np-mist)",
        padding: "80px 6% 40px",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 48 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 32 }}>
            Ninety <span style={{ fontStyle: "italic", color: "var(--np-gold)" }}>Plus.</span>
          </div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: 16, color: "var(--np-mist)", marginTop: 4 }}>
            Specialty Coffee
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.15em", marginTop: 28, color: "var(--np-mist)", textTransform: "uppercase" }}>
            Located beside Giga Boutique Mall, DHA Phase II, Islamabad
          </div>
        </div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="link-underline" style={{ fontSize: 14 }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          <a
            href="https://instagram.com/ninetyplus.pk"
            target="_blank"
            rel="noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}
            className="link-underline"
          >
            <Instagram size={18} /> @ninetyplus.pk
          </a>
          <a
            href="https://wa.me/923000000000"
            target="_blank"
            rel="noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}
            className="link-underline"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
          <div style={{ marginTop: "auto", fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.2em", color: "var(--np-mist)", textTransform: "uppercase" }}>
            © 2026 Ninety Plus Coffee
          </div>
        </div>
      </div>
    </footer>
  );
}
