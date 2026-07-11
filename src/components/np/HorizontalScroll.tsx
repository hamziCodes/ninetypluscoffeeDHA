import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HorizontalScroll({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = containerRef.current!;
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      const totalScroll = track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => { tween.kill(); };
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ height: "100vh", overflow: "hidden", position: "relative" }}>
      <div ref={trackRef} style={{ height: "100vh", display: "flex", willChange: "transform" }}>
        {children}
      </div>
    </section>
  );
}
