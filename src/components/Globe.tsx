import { useEffect, useRef } from "react";
import { projectPoint, greatCircle, KAMPALA, LatLon } from "../lib/globe";
import { landDots } from "../data/landDots";

const TILT = 18;
const DEG_PER_SECOND = 6;
const ARC_PERIOD = 5000;
const ARC_STEPS = 48;

const DESTINATIONS: LatLon[] = [
  { lat: 51.5, lon: -0.12 }, // London
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: 40.71, lon: -74.0 }, // New York
  { lat: 6.52, lon: 3.38 }, // Lagos
  { lat: -26.2, lon: 28.05 }, // Johannesburg
  { lat: 19.08, lon: 72.88 }, // Mumbai
  { lat: 35.68, lon: 139.69 }, // Tokyo
  { lat: -23.55, lon: -46.63 }, // Sao Paulo
  { lat: 50.11, lon: 8.68 }, // Frankfurt
  { lat: -33.87, lon: 151.21 }, // Sydney
  { lat: 37.77, lon: -122.42 }, // San Francisco
];
const ARC_STAGGER = ARC_PERIOD / DESTINATIONS.length;
const ARCS = DESTINATIONS.map((d) => greatCircle(KAMPALA, d, ARC_STEPS));

export default function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rotation = KAMPALA.lon;
    let raf: number | null = null;
    let inView = true;
    let last = 0;
    let dragX: number | null = null;

    const color = (name: string) =>
      getComputedStyle(canvas).getPropertyValue(name).trim() || "#888";

    function draw(t: number) {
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

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) / 2 / 1.28;
      const text = color("--text");
      const accent = color("--accent");
      const line = color("--line");
      const surface = color("--surface");
      const at = (p: LatLon, r = 1) => {
        const q = projectPoint(p, rotation, TILT, r);
        return { px: cx + q.x * R, py: cy + q.y * R, visible: q.visible, z: q.z };
      };

      ctx!.globalAlpha = 1;
      ctx!.beginPath();
      ctx!.arc(cx, cy, R, 0, Math.PI * 2);
      ctx!.fillStyle = surface;
      ctx!.fill();
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = line;
      ctx!.stroke();

      ctx!.fillStyle = text;
      for (const [lat, lon] of landDots) {
        const d = at({ lat, lon });
        if (!d.visible) continue;
        ctx!.globalAlpha = 0.18 + 0.6 * d.z;
        ctx!.beginPath();
        ctx!.arc(d.px, d.py, 0.9 + 0.7 * d.z, 0, Math.PI * 2);
        ctx!.fill();
      }

      ctx!.globalAlpha = 0.4;
      ctx!.strokeStyle = accent;
      ctx!.lineWidth = 1;
      let pen = false;
      ctx!.beginPath();
      for (let lon = -180; lon <= 180; lon += 4) {
        const d = at({ lat: 0, lon });
        if (!d.visible) {
          pen = false;
          continue;
        }
        if (pen) ctx!.lineTo(d.px, d.py);
        else ctx!.moveTo(d.px, d.py);
        pen = true;
      }
      ctx!.stroke();

      ARCS.forEach((arc, i) => {
        const p = (((t + i * ARC_STAGGER) % ARC_PERIOD) / ARC_PERIOD);
        const head = Math.min(1, p / 0.5);
        const tail = p < 0.5 ? 0 : (p - 0.5) / 0.5;
        const from = Math.floor(tail * ARC_STEPS);
        const to = Math.floor(head * ARC_STEPS);
        ctx!.globalAlpha = 0.9;
        ctx!.strokeStyle = accent;
        ctx!.lineWidth = 1.5;
        let started = false;
        ctx!.beginPath();
        for (let k = from; k <= to; k++) {
          const d = at(arc[k], 1 + arc[k].alt);
          if (!d.visible) {
            started = false;
            continue;
          }
          if (started) ctx!.lineTo(d.px, d.py);
          else ctx!.moveTo(d.px, d.py);
          started = true;
        }
        ctx!.stroke();
      });

      const k = at(KAMPALA);
      if (k.visible) {
        const pulse = reduced ? 0 : (t % 2000) / 2000;
        ctx!.fillStyle = accent;
        ctx!.strokeStyle = accent;
        ctx!.globalAlpha = 1;
        ctx!.beginPath();
        ctx!.arc(k.px, k.py, 4, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 0.6 * (1 - pulse);
        ctx!.beginPath();
        ctx!.arc(k.px, k.py, 6 + 10 * pulse, 0, Math.PI * 2);
        ctx!.stroke();
      }
      ctx!.globalAlpha = 1;
    }

    function frame(ts: number) {
      raf = null;
      if (last && dragX === null) rotation += ((ts - last) / 1000) * DEG_PER_SECOND;
      last = ts;
      draw(ts);
      start();
    }

    function start() {
      if (reduced || !inView || raf !== null) return;
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      if (raf !== null) window.cancelAnimationFrame(raf);
      raf = null;
      last = 0;
    }

    const onResize = () => {
      if (reduced) draw(0);
    };
    window.addEventListener("resize", onResize);

    // A static (reduced-motion) frame must repaint when the theme changes.
    const themeObserver = new MutationObserver(() => {
      if (reduced) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      });
      observer.observe(canvas);
    }

    const onDown = (e: PointerEvent) => {
      dragX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (dragX === null) return;
      rotation -= (e.clientX - dragX) * 0.4;
      dragX = e.clientX;
      if (reduced) draw(0);
    };
    const onUp = () => {
      dragX = null;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    if (reduced) draw(0);
    else start();

    return () => {
      stop();
      observer?.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`globe${className ? " " + className : ""}`}
      role="img"
      aria-label="Rotating globe centred on Kampala, Uganda"
    />
  );
}
