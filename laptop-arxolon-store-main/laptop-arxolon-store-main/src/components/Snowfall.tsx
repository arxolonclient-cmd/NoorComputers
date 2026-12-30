import { useEffect, useRef } from "react";
import { Snowflake } from "lucide-react";
import { useSnow } from "../store/snow";

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
}

/**
 * Seasonal snow falling over the whole website.
 * Canvas based, pointer-events none so clicks are never blocked.
 * Lightweight: fewer flakes on small screens, pauses when the tab is
 * hidden, and respects prefers-reduced-motion.
 */
export function Snowfall() {
  const snowOn = useSnow((s) => s.snowOn);
  const toggleSnow = useSnow((s) => s.toggleSnow);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!snowOn) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Fewer flakes on mobile for performance.
    const count = width < 640 ? 55 : width < 1024 ? 90 : 130;
    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.6,
      speed: 0.35 + Math.random() * 0.95,
      drift: 0.25 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.6,
    }));

    let t = 0;
    const tick = () => {
      if (!running) return;
      t += 0.008;
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed;
        f.x += Math.sin(t * 2 + f.phase) * f.drift * 0.4;
        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        // Soft blue-grey tint so flakes stay visible on white sections too.
        ctx.fillStyle = `rgba(190, 214, 242, ${f.opacity})`;
        ctx.shadowColor = "rgba(140, 175, 220, 0.55)";
        ctx.shadowBlur = 4;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onResize = () => resize();
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [snowOn]);

  return (
    <>
      {snowOn && (
        <canvas
          ref={canvasRef}
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90]"
        />
      )}
      <button
        type="button"
        onClick={toggleSnow}
        aria-pressed={snowOn}
        aria-label={snowOn ? "Turn snow off" : "Turn snow on"}
        title={snowOn ? "Snow: On — tap to turn off" : "Snow: Off — tap to turn on"}
        className={`fixed bottom-5 left-4 z-[95] grid h-9 w-9 sm:bottom-6 sm:left-6 place-items-center rounded-full border shadow-lg backdrop-blur transition hover:-translate-y-0.5 ${
          snowOn
            ? "border-white/40 bg-ink/80 text-white"
            : "border-ink/10 bg-white/85 text-ink/60"
        }`}
      >
        <Snowflake size={15} className={snowOn ? "animate-[spin_9s_linear_infinite]" : ""} />
      </button>
    </>
  );
}

export default Snowfall;
