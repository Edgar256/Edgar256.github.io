import { useEffect, useRef } from "react";
import { portraitDots } from "../data/portraitDots";

/** Static halftone portrait. Dot size follows brightness in dark theme and darkness in light theme. */
export default function PortraitDots({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!canvas || !ctx) return;

    function draw() {
      const rect = canvas!.getBoundingClientRect();
      const w = rect.width || 320;
      const h = rect.height || w;
      const dpr = window.devicePixelRatio || 1;
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas!.width !== bw || canvas!.height !== bh) {
        canvas!.width = bw;
        canvas!.height = bh;
      }
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);

      const dark = document.documentElement.dataset.theme !== "light";
      const style = getComputedStyle(canvas!);
      ctx!.fillStyle = style.getPropertyValue(dark ? "--text" : "--accent").trim() || "#888";
      const unit = (w * 0.94) / 1000; // leave a margin so the crown is not clipped
      const ox = w * 0.03;
      const oy = w * 0.04;
      for (const [x, y, level] of portraitDots) {
        const l = dark ? level : 5 - level;
        ctx!.globalAlpha = 0.25 + 0.15 * l;
        ctx!.beginPath();
        ctx!.arc(ox + x * unit, oy + y * unit, unit * (1.6 + 1.5 * l), 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
    }

    draw();
    window.addEventListener("resize", draw);
    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => {
      window.removeEventListener("resize", draw);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`portrait${className ? " " + className : ""}`}
      aria-hidden="true"
    />
  );
}
