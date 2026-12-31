import { useEffect, useState } from "react";
import { Gift, Laptop, Percent, X } from "lucide-react";
import { getOfferInfo, INSTAGRAM_URL, type OfferInfo } from "../lib/offers";
import { formatPrice } from "../lib/format";
import { InstagramLogo, WhatsAppLogo } from "./SocialLogos";
import { HeroArt } from "./HeroArt";

const SESSION_KEY = "noorcomputers:offer-popup-shown";
const WHATSAPP_URL = "https://wa.me/918454804048";

/**
 * Special-offer popup shown when the site opens (once per browser
 * session, after the logo splash). Admin > Offers has three styles,
 * each Yes/No; the first Yes style shows here:
 *  1 = New Year / Instagram style (navy, gift, sparkles)
 *  2 = Laptop special-offer style (orange, laptop picture, slide-in)
 *  3 = Big discount style (coupon card, big percent, crossed price)
 * All three No = no popup and no offer anywhere.
 */
export function OfferPopup() {
  const [open, setOpen] = useState(false);
  const offer = getOfferInfo();

  useEffect(() => {
    if (!offer.enabled || !offer.popupEnabled) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      /* sessionStorage unavailable — still show once */
    }
    // Wait for the logo splash to finish before the offer appears.
    const t = window.setTimeout(() => setOpen(true), 3400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  if (!open || !offer.enabled || !offer.style) return null;

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-ink/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`${offer.title} offer`}
      onClick={close}
    >
      <OfferPopupCard offer={offer} close={close} />
    </div>
  );
}

/**
 * The exact popup card shown on the public site. Admin > Offers
 * renders this same component as its live preview, so what the
 * owner sees in Admin is exactly what visitors get.
 */
export function OfferPopupCard({
  offer,
  close = () => {},
}: {
  offer: OfferInfo;
  close?: () => void;
}) {
  if (!offer.style) return null;
  return (
    <div
      className="nc-offer-pop relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl bg-white text-left shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {offer.style === 1 && <Style1 offer={offer} close={close} />}
      {offer.style === 2 && <Style2 offer={offer} close={close} />}
      {offer.style === 3 && <Style3 offer={offer} close={close} />}
      <button
        type="button"
        onClick={close}
        aria-label="Close offer"
        className={`absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full transition ${
          offer.style === 3
            ? "bg-ink/8 text-ink hover:bg-ink/15"
            : "bg-white/15 text-white hover:bg-white/30"
        }`}
      >
        <X size={19} />
      </button>
    </div>
  );
}

function AccessoriesLine({ offer, dark = false }: { offer: OfferInfo; dark?: boolean }) {
  if (!offer.accessoriesEnabled) return null;
  return (
    <p className={`mt-2 text-[14px] font-bold ${dark ? "text-accent-light" : "text-accent-dark"}`}>
      + {offer.accessories.length} free accessories with every laptop
    </p>
  );
}

function SeeLaptops({ close, light = false }: { close: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={close}
      className={`mt-2.5 h-11 w-full rounded-xl text-[14.5px] font-bold transition ${
        light ? "text-white/85 hover:bg-white/10" : "text-ink/60 hover:bg-[#EEF2F7] hover:text-ink"
      }`}
    >
      See laptops
    </button>
  );
}

/* Style 1 — New Year / Instagram style (as before) */
function Style1({ offer, close }: { offer: OfferInfo; close: () => void }) {
  return (
    <>
      <div className="relative overflow-hidden bg-ink px-6 pb-7 pt-8 text-center text-white">
        <span className="nc-sparkle left-[12%] top-4" aria-hidden />
        <span className="nc-sparkle right-[16%] top-8" style={{ animationDelay: "0.5s" }} aria-hidden />
        <span className="nc-sparkle left-[24%] bottom-4" style={{ animationDelay: "1s" }} aria-hidden />
        <span className="nc-sparkle right-[10%] bottom-6" style={{ animationDelay: "1.4s" }} aria-hidden />
        <div className="nc-hero-art mx-auto -mb-2 w-[240px] max-w-full">
          <HeroArt kind="gift" />
        </div>
        <p className="mt-4 text-[13px] font-extrabold uppercase tracking-[0.18em] text-accent-light">
          {offer.title}
        </p>
        <p className="mt-1.5 text-[30px] font-extrabold leading-tight">
          {offer.discountText} off
          <span className="block text-[19px] font-bold text-white/85">
            on every laptop you choose
          </span>
        </p>
      </div>
      <div className="px-6 py-5 text-center">
        {offer.condition && (
          <p className="text-[15px] font-semibold leading-relaxed text-ink/75">{offer.condition}</p>
        )}
        <AccessoriesLine offer={offer} />
        <p className="nc-coupon-chip-dark mx-auto mt-3 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-extrabold tracking-widest text-ink">
          <Gift size={16} className="text-accent-dark" /> NOOR1000
        </p>
        {offer.accessoriesEnabled && offer.accessories.some((a) => a.image) && (
          <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
            {offer.accessories.filter((a) => a.image).slice(0, 7).map((a) => (
              <img key={a.name} src={a.image} alt="" loading="lazy"
                className="h-11 w-11 rounded-lg border border-ink/10 bg-white object-cover" />
            ))}
          </div>
        )}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-accent text-[16px] font-extrabold text-ink transition hover:bg-accent-dark"
        >
          <InstagramLogo className="h-6 w-6" />
          Follow @noorcomputers
        </a>
        <SeeLaptops close={close} />
        <p className="mt-1 text-[12px] text-ink/45">
          Show your follow at the shop or on WhatsApp to claim the offer.
        </p>
      </div>
    </>
  );
}

/* Style 2 — laptop special-offer style: orange design, laptop picture */
function Style2({ offer, close }: { offer: OfferInfo; close: () => void }) {
  return (
    <>
      <div className="nc-offer2-head relative overflow-hidden px-6 pb-6 pt-8 text-center text-white">
        <span className="nc-offer2-ring left-[-30px] top-[-30px]" aria-hidden />
        <span className="nc-offer2-ring bottom-[-44px] right-[-24px]" style={{ animationDelay: "1.2s" }} aria-hidden />
        <p className="relative text-[13px] font-extrabold uppercase tracking-[0.18em] text-white/85">
          {offer.title}
        </p>
        <p className="relative mt-1.5 text-[27px] font-extrabold leading-tight">{offer.headline}</p>
        {offer.discount > 0 && (
          <p className="nc-offer2-badge relative mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-[15px] font-extrabold text-accent-light">
            <Laptop size={17} /> {offer.discountText} off on laptops
          </p>
        )}
        <img
          src="/images/banner-business-desk.jpg"
          alt="Laptop at Noor Computers"
          className="nc-offer2-img relative mx-auto mt-4 h-[132px] w-full rounded-2xl object-cover shadow-lg"
          loading="eager"
        />
      </div>
      <div className="px-6 py-5 text-center">
        {offer.condition && (
          <p className="text-[15px] font-semibold leading-relaxed text-ink/75">{offer.condition}</p>
        )}
        <AccessoriesLine offer={offer} />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-ink text-[16px] font-extrabold text-white transition hover:bg-ink/90"
        >
          <WhatsAppLogo className="h-6 w-6" />
          Ask on WhatsApp
        </a>
        <SeeLaptops close={close} />
      </div>
    </>
  );
}

/* Style 3 — Big discount coupon style: big percent, crossed price */
function Style3({ offer, close }: { offer: OfferInfo; close: () => void }) {
  return (
    <div className="px-5 py-6">
      <div className="nc-offer3-coupon rounded-2xl px-5 py-6 text-center">
        <span className="nc-offer3-wiggle mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-ink">
          <Percent size={28} />
        </span>
        <p className="mt-3 text-[13px] font-extrabold uppercase tracking-[0.2em] text-accent-dark">
          {offer.title}
        </p>
        <p className="mt-1 text-[56px] font-extrabold leading-none text-ink">
          {offer.percent}% <span className="text-accent-dark">OFF</span>
        </p>
        <p className="mt-2 text-[16px] font-bold text-ink/70">on selected laptops</p>
        {offer.originalPrice > 0 && (
          <p className="mt-3 text-[17px] font-extrabold text-ink">
            <span className="mr-2 font-bold text-ink/40 line-through">
              {formatPrice(offer.originalPrice)}
            </span>
            {formatPrice(offer.discountedPrice)}
            <span className="block text-[12px] font-semibold text-ink/45">
              example price after discount
            </span>
          </p>
        )}
        {offer.condition && (
          <p className="mt-3 text-[14.5px] font-semibold leading-relaxed text-ink/70">
            {offer.condition}
          </p>
        )}
        <AccessoriesLine offer={offer} />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-accent text-[16px] font-extrabold text-ink transition hover:bg-accent-dark"
        >
          <WhatsAppLogo className="h-6 w-6" />
          Get this discount
        </a>
        <SeeLaptops close={close} />
      </div>
    </div>
  );
}

export default OfferPopup;
