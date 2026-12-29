import { Link } from "react-router-dom";

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

/** Noor Computers (NCS) logo — navy & orange mark on a clean white chip. */
export function Logo({ inverted = false, compact = false, className = "" }: LogoProps) {
  return (
    <Link to="/" className={`group flex shrink-0 items-center gap-2.5 ${className}`} aria-label="Noor Computers — home">
      <span className="grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white px-2 py-1.5 shadow-sm ring-1 ring-ink/10">
        <img src="/images/noor-logo.png" alt="Noor Computers logo" className="h-7 w-auto object-contain" />
      </span>
      {!compact && (
        <span className="whitespace-nowrap font-display text-[15px] font-bold leading-none tracking-tight sm:text-base">
          <span className={inverted ? "text-white" : "text-ink"}>NOOR COMPUTERS</span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
