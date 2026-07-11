import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MagneticButton } from "@/components/np/MagneticButton";
import { Instagram, MessageCircle, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Waitlist — Ninety Plus Coffee" },
      { name: "description", content: "Get in touch. Join the waitlist. Or just say hi." },
      { property: "og:title", content: "Contact — Ninety Plus Coffee" },
      { property: "og:description", content: "WhatsApp, Instagram, or just write." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <div className="page" style={{ background: "var(--np-cream)" }}>
      <section style={{ padding: "20vw 6% 14vw", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          <div className="eyebrow">CONTACT</div>
          <h1 className="font-display italic" style={{ fontSize: "5vw", margin: "20px 0 32px", color: "var(--np-charcoal)", lineHeight: 1.05 }}>
            Let's talk coffee.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--np-charcoal)", opacity: 0.8, maxWidth: 480 }}>
            Press, partnerships, supplier intros, or just a question about beans — drop us a line. We answer everything.
          </p>
          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
            <a href="https://wa.me/923000000000" target="_blank" rel="noreferrer" className="link-underline" style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 16 }}>
              <MessageCircle size={20} /> WhatsApp — +92 300 000 0000
            </a>
            <a href="https://instagram.com/ninetyplus.pk" target="_blank" rel="noreferrer" className="link-underline" style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 16 }}>
              <Instagram size={20} /> @ninetyplus.pk
            </a>
            <a href="mailto:hello@ninetyplus.pk" className="link-underline" style={{ fontSize: 16 }}>hello@ninetyplus.pk</a>
          </div>
          <div className="font-mono" style={{ marginTop: 48, fontSize: 11, letterSpacing: "0.3em", color: "var(--np-charcoal)", opacity: 0.5, textTransform: "uppercase" }}>
            Located beside Giga Boutique Mall, DHA Phase II, Islamabad
            <br />
            Pakistan
          </div>
        </div>

        <div>
          {sent ? (
            <div className="font-serif italic" style={{ fontSize: 40, color: "var(--np-green)", lineHeight: 1.2 }}>
              We'll be in touch.
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              style={{ display: "flex", flexDirection: "column", gap: 32 }}
            >
              <input
                required
                aria-label="Name"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-line"
              />
              <input
                required
                type="email"
                aria-label="Email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-line"
              />
              <textarea
                required
                aria-label="Message"
                placeholder="Tell us what's on your mind..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                style={{
                  borderBottom: "1px solid var(--np-charcoal)",
                  padding: "12px 0",
                  fontSize: 16,
                  resize: "vertical",
                  width: "100%",
                  minHeight: 120,
                }}
              />
              <div>
                <MagneticButton variant="gold" type="submit">Send Message <ArrowRight size={16} /></MagneticButton>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
