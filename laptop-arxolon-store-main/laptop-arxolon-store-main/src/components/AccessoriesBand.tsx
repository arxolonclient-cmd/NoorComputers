import {
  Backpack,
  Cable,
  Droplets,
  Keyboard,
  Monitor,
  Mouse,
  RectangleHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { getOfferInfo } from "../lib/offers";
import { formatPrice } from "../lib/format";

function iconFor(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (n.includes("bag")) return Backpack;
  if (n.includes("stand")) return Monitor;
  if (n.includes("pad")) return RectangleHorizontal;
  if (n.includes("mouse")) return Mouse;
  if (n.includes("keyboard")) return Keyboard;
  if (n.includes("clean") || n.includes("gel")) return Droplets;
  if (n.includes("adaptor") || n.includes("adapter") || n.includes("cable") || n.includes("charger"))
    return Cable;
  return Sparkles;
}

/**
 * Free-accessories band (sample structure, Noor list from Admin > Offers):
 * heading, total value crossed out + FREE, then one tile per accessory.
 */
export function AccessoriesBand({ compact = false }: { compact?: boolean }) {
  const offer = getOfferInfo();
  if (!offer.accessoriesEnabled) return null;

  return (
    <section
      className={`nc-rise overflow-hidden rounded-2xl bg-ink text-white ${compact ? "p-4" : "p-5 sm:p-7"}`}
      aria-label={offer.accessoriesTitle}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-accent-light">
            Free with your laptop
          </p>
          <h2 className={`${compact ? "text-[20px]" : "text-[25px] sm:text-[28px]"} mt-1 font-extrabold leading-tight`}>
            {offer.accessoriesTitle}
          </h2>
        </div>
        {offer.accessoriesTotal > 0 && (
          <p className="text-[17px] font-bold">
            <span className="text-white/55 line-through">
              {formatPrice(offer.accessoriesTotal)}
            </span>{" "}
            <span className="rounded-lg bg-accent px-2.5 py-1 text-[15px] font-extrabold text-ink">
              FREE
            </span>
          </p>
        )}
      </div>

      <ul
        className={`mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 ${compact ? "" : "lg:grid-cols-7 sm:gap-3"}`}
      >
        {offer.accessories.map((a, i) => {
          const Icon = iconFor(a.name);
          return (
            <li
              key={`${a.name}-${i}`}
              className="rounded-2xl bg-white/8 px-2 py-3.5 text-center"
            >
              {a.image ? (
                <img
                  src={a.image}
                  alt={a.name}
                  loading="lazy"
                  className="mx-auto h-20 w-full rounded-xl bg-white object-contain"
                />
              ) : (
                <span
                  className="nc-float mx-auto grid h-11 w-11 place-items-center rounded-full bg-accent/20 text-accent-light"
                  style={{ animationDelay: `${i * 0.35}s` }}
                >
                  <Icon size={21} />
                </span>
              )}
              <p className="mt-2 text-[12.5px] font-bold leading-snug">{a.name}</p>
              {a.price > 0 && (
                <p className="mt-0.5 text-[12px] font-semibold text-white/55">
                  <span className="line-through">{formatPrice(a.price)}</span>{" "}
                  <span className="font-extrabold text-accent-light">FREE</span>
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[13.5px] text-white/70">
        Every laptop comes ready to use — customized bag, adapter, stand, mouse and more, at no extra cost.
      </p>
    </section>
  );
}

export default AccessoriesBand;
