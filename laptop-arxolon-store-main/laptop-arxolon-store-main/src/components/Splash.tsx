import { useEffect, useRef, useState } from "react";

/**
 * Opening splash with the exact Noor Computer logo Umme sent
 * (NOOR COMPUTER / NCSS / SALES & SERVICE).
 *
 * Sequence, like the sample: the middle NCSS mark appears first,
 * then "NOOR COMPUTER" above it, then the "SALES & SERVICE" line
 * below; the whole logo then splits apart to the sides and the
 * home screen shows behind it. The three layers are clipped
 * copies of the one logo image, so it always stays the real logo.
 *
 * Shown once per browser session (first opening only) — internal
 * navigation and full-page reloads in the same session do not
 * repeat it. Tap to skip, reduced motion gets a short fade, and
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

export function Splash() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(splashAlreadyShown);
  const timers = useRef<number[]>([]);

  const finish = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setLeaving(true);
    timers.current.push(window.setTimeout(() => setGone(true), 220));
  };

  useEffect(() => {
    if (gone) return;
    markSplashShown();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Assembled logo holds, then splits open (see public.css timings).
    const splitAt = reduced ? 500 : 2050;
    const goneAt = reduced ? 850 : 2750;
    timers.current.push(window.setTimeout(() => setLeaving(true), splitAt));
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
        {/* Assembled logo, revealed in three layers */}
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-middle" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-top" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-bottom" />
        {/* Split halves that open to the sides */}
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-half-left" />
        <img src={LOGO_SRC} alt="" className="nc-splash-layer nc-splash-half-right" />
      </div>
    </div>
  );
}

export default Splash;
