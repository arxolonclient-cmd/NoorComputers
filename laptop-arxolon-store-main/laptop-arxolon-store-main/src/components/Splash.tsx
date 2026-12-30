import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

/**
 * Opening splash with the exact Noor Computer logo Umme sent
 * (NOOR COMPUTER / NCSS / SALES & SERVICE).
 *
 * Entry, like the sample: the middle NCSS mark appears first,
 * then "NOOR COMPUTER" above it, then the "SALES & SERVICE" line
 * below, and the complete logo holds perfectly assembled.
 *
 * Exit: the whole logo shatters like crystal / mirror glass —
 * crack lines flash across it and it breaks into small glass
 * shards that fly out, fall, and fade, revealing the home screen
 * behind. The letters never split into halves and never separate
 * from each other; the shards are clipped pieces of the one logo
 * image, so it always stays the real logo.
 *
 * Shown once per browser session (first opening only) — internal
 * navigation and full-page reloads in the same session do not
 * repeat it. Tap to skip, reduced motion gets a simple fade, and
 * it never shows on /admin (App only mounts it in the public shell).
 */
const SPLASH_SESSION_KEY = "noorcomputers:splash-shown:v1";
const LOGO_SRC = "/images/noor-splash-logo.jpg";
let splashShownThisLoad = false;

function splashAlreadyShown() {
  if (splashShownThisLoad) return true;
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markSplashShown() {
  splashShownThisLoad = true;
  try {
    window.sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
  } catch {
    // Storage unavailable: the module flag still prevents repeats
    // during this page load / internal navigation.
  }
}

/* Glass shards: a grid of clipped pieces of the same logo image.
   Each shard flies outward from the centre with its own rotation,
   delay, and a downward pull, like broken mirror glass. Values
   are deterministic so the shatter looks the same every opening. */
const SHARD_COLS = 9;
const SHARD_ROWS = 4;

type Shard = { clip: string; style: CSSProperties };

function buildShards(): Shard[] {
  const shards: Shard[] = [];
  for (let row = 0; row < SHARD_ROWS; row++) {
    for (let col = 0; col < SHARD_COLS; col++) {
      const i = row * SHARD_COLS + col;
      const left = (col / SHARD_COLS) * 100;
      const right = 100 - ((col + 1) / SHARD_COLS) * 100;
      const top = (row / SHARD_ROWS) * 100;
      const bottom = 100 - ((row + 1) / SHARD_ROWS) * 100;
      // Slight overlap so no seams show while assembled.
      const clip = `inset(${Math.max(0, top - 0.6)}% ${Math.max(0, right - 0.6)}% ${Math.max(0, bottom - 0.6)}% ${Math.max(0, left - 0.6)}%)`;
      const dx = col - (SHARD_COLS - 1) / 2;
      const dy = row - (SHARD_ROWS - 1) / 2;
      const jitter = ((i * 37) % 11) - 5;
      const tx = dx * 10 + jitter * 1.6;
      const ty = dy * 13 + 16 + ((i * 53) % 9);
      const rot = dx * 9 + jitter * 7;
      const delay = 0.1 + (Math.abs(dx) + Math.abs(dy)) * 0.018;
      shards.push({
        clip,
        style: {
          clipPath: clip,
          ["--nc-tx" as string]: `${tx}vw`,
          ["--nc-ty" as string]: `${ty}vh`,
          ["--nc-rot" as string]: `${rot}deg`,
          ["--nc-delay" as string]: `${delay.toFixed(3)}s`,
        } as CSSProperties,
      });
    }
  }
  return shards;
}

export function Splash() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(splashAlreadyShown);
  const timers = useRef<number[]>([]);
  const shards = useMemo(buildShards, []);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finish = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setLeaving(true);
    timers.current.push(
      window.setTimeout(() => setGone(true), reducedMotion() ? 320 : 820)
    );
  };

  useEffect(() => {
    if (gone) return;
    markSplashShown();
    const reduced = reducedMotion();
    // Entry assembles by ~1.8s, the whole logo holds, then it
    // cracks and shatters (see public.css timings).
    const shatterAt = reduced ? 500 : 2150;
    const goneAt = reduced ? 850 : 3000;
    timers.current.push(window.setTimeout(() => setLeaving(true), shatterAt));
    timers.current.push(window.setTimeout(() => setGone(true), goneAt));
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      data-testid="nc-splash"
      onClick={finish}
      className={`nc-splash fixed inset-0 z-[200] grid place-items-center bg-white ${
        leaving ? "nc-splash-leaving pointer-events-none" : ""
      }`}
    >
      <div className="nc-splash-stage">
        {/* Assembled logo, revealed in three layers, then held whole */}
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-middle" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-top" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-bottom" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-full" />
        {/* Glass shards of the same logo, for the shatter exit */}
        {shards.map((shard, i) => (
          <img
            key={i}
            src={LOGO_SRC}
            alt=""
            className="nc-splash-layer nc-splash-shard"
            style={shard.style}
          />
        ))}
        {/* Crack lines that flash across the logo as it breaks */}
        <svg
          className="nc-splash-cracks"
          viewBox="0 0 1000 380"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g fill="none" strokeLinecap="round">
            <path d="M500 190 L430 120 L350 96 L240 60" />
            <path d="M500 190 L585 118 L690 92 L820 52" />
            <path d="M500 190 L448 262 L360 300 L250 336" />
            <path d="M500 190 L560 268 L668 302 L790 340" />
            <path d="M500 190 L492 96 L505 20" />
            <path d="M500 190 L512 292 L500 366" />
            <path d="M500 190 L380 186 L210 178 L60 190" />
            <path d="M500 190 L628 182 L800 176 L948 186" />
            <path d="M430 120 L452 190 L448 262" />
            <path d="M585 118 L560 190 L560 268" />
            <path d="M350 96 L380 186 L360 300" />
            <path d="M690 92 L628 182 L668 302" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default Splash;
