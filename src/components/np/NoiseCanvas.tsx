import { useEffect, useRef } from "react";

export function NoiseCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const size = 250;
    canvas.width = size;
    canvas.height = size;
    let raf = 0;
    let last = 0;

    const draw = (t: number) => {
      if (t - last > 80) {
        const img = ctx.createImageData(size, size);
        const data = img.data;
        for (let i = 0; i < data.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          data[i] = v; data[i + 1] = v; data[i + 2] = v; data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        last = t;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={ref}
      className="noise-canvas"
      aria-hidden="true"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
}
