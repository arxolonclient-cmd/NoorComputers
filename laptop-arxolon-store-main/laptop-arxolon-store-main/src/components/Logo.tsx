import { Link } from "react-router-dom";

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

/** Noor Computers (NCS) logo — navy & orange mark on a clean white chip. */
export function Logo({ inverted = false, compact = false, className = "" }: LogoProps) {
  return (
    <Link to="/" className={`group flex min-w-0 shrink items-center gap-1.5 min-[400px]:gap-2 ${className}`} aria-label="Noor Computers — home">
      <span className="grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white px-1.5 py-1 shadow-sm ring-1 ring-ink/10 min-[400px]:px-2 min-[400px]:py-1.5">
        <img src="/images/noor-logo.png" alt="Noor Computers logo" className="h-5 w-auto object-contain min-[400px]:h-6 sm:h-7" />
      </span>
      {!compact && (
        <span className="whitespace-nowrap font-display text-[11px] font-bold leading-none tracking-tight min-[400px]:text-[13px] sm:text-base">
          <span className={inverted ? "text-white" : "text-ink"}>NOOR COMPUTERS</span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
