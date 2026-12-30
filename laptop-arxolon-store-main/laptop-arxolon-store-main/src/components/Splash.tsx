import { useEffect, useState } from "react";

/**
 * Opening splash: only the Noor logo, with
 * "Noor Computer Sales and Services" underneath, then the site.
 * Short, dismissible by tap, respects reduced motion, never on /admin
 * (App only mounts it in the public shell).
 */
export function Splash() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduced ? 350 : 1400;
    const t1 = window.setTimeout(() => setLeaving(true), hold);
    const t2 = window.setTimeout(() => setGone(true), hold + 380);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={() => {
        setLeaving(true);
        window.setTimeout(() => setGone(true), 200);
      }}
      className={`fixed inset-0 z-[200] grid place-items-center bg-white ${
        leaving ? "nc-splash-leaving pointer-events-none" : ""
      }`}
    >
      <div className="nc-splash-logo flex flex-col items-center px-6 text-center">
        <img
          src="/images/noor-logo.png"
          alt=""
          className="h-24 w-auto max-w-[240px] object-contain sm:h-32 sm:max-w-[320px]"
        />
        <p className="mt-4 text-lg font-bold tracking-wide text-ink sm:text-2xl">
          Noor Computer Sales and Services
        </p>
      </div>
    </div>
  );
}

export default Splash;
