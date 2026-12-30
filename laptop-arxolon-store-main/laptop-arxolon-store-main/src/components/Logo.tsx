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
      <span className="grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white px-2 py-1.5 shadow-sm ring-1 ring-ink/10">
        <img src="/images/noor-logo.png" alt="Noor Computers logo" className="h-7 w-auto object-contain min-[400px]:h-8 sm:h-11" />
      </span>
      {!compact && (
        <span className="hidden whitespace-nowrap font-display min-[480px]:block text-[10px] font-bold leading-none tracking-tight min-[400px]:text-[13px] sm:text-base">
          <span className={inverted ? "text-white" : "text-ink"}>NOOR COMPUTERS</span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
