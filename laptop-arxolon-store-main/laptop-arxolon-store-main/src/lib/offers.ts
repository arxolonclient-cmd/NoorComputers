import { getSettings } from "../api/store";
import { formatPrice } from "./format";
import type { Settings } from "../types";

export interface Accessory {
  name: string;
  /** Old price in ₹ shown crossed, 0 = do not show */
  price: number;
  /** Optional picture path (Admin list third field) — icon shown until set */
  image?: string;
}

const OLD_DEFAULT_ACCESSORIES = [
  "Laptop bag|300",
  "Wireless mouse|200",
  "Keyboard guard|100",
  "Mousepad|50",
  "Cleaning kit|100",
  "Adaptor + power cable|500",
].join("\n");
const PREV_DEFAULT_ACCESSORIES = [
  "Noor Computer customized bag|500",
  "Original adapter with power cable|500",
  "Laptop stand|300",
  "Mouse|200",
  "Mouse pad|50",
  "Keyboard protector|100",
  "Cleaning gel|100",
].join("\n");
const PREV_PICTURED_ACCESSORIES = [
  "Noor Computer customized bag|1499|/images/accessories/bag.jpg",
  "Original adapter with power cable|500",
  "Laptop stand|300",
  "Mouse|899|/images/accessories/mouse.jpg",
  "Mouse pad|399|/images/accessories/mouse-pad.jpg",
  "Keyboard protector|499|/images/accessories/keyboard-protector.jpg",
  "Cleaning gel|100",
].join("\n");
const PREV_ALL_PICTURED_ACCESSORIES = [
  "Noor Computer customized bag|500|/images/accessories/bag.jpg",
  "Original adapter with power cable|500|/images/accessories/adapter.jpg",
  "Laptop stand|300|/images/accessories/laptop-stand.jpg",
  "Mouse|200|/images/accessories/mouse.jpg",
  "Mouse pad|50|/images/accessories/mouse-pad.jpg",
  "Keyboard protector|100|/images/accessories/keyboard-protector.jpg",
  "Cleaning gel|100|/images/accessories/cleaning-gel.jpg",
].join("\n");
const PREV_GEL_ACCESSORIES = [
  "Noor Computer customized bag|1499|/images/accessories/bag.jpg",
  "Original adapter with power cable|1999|/images/accessories/adapter.jpg",
  "Laptop stand|1299|/images/accessories/laptop-stand.jpg",
  "Mouse|899|/images/accessories/mouse.jpg",
  "Mouse pad|399|/images/accessories/mouse-pad.jpg",
  "Keyboard protector|499|/images/accessories/keyboard-protector.jpg",
  "Cleaning gel|499|/images/accessories/cleaning-gel.jpg",
].join("\n");
const NEW_DEFAULT_ACCESSORIES = [
  "Noor Computer customized bag|1499|/images/accessories/bag.jpg",
  "Original adapter with power cable|1999|/images/accessories/adapter.jpg",
  "Laptop stand|1299|/images/accessories/laptop-stand.jpg",
  "Mouse|899|/images/accessories/mouse.jpg",
  "Mouse pad|399|/images/accessories/mouse-pad.jpg",
  "Keyboard protector|499|/images/accessories/keyboard-protector.jpg",
  "Cleaning kit|499|/images/accessories/cleaning-gel.jpg",
].join("\n");

export type OfferStyle = 1 | 2 | 3;

export interface OfferInfo {
  /** True when one of the three offer styles is Yes (on) in Admin */
  enabled: boolean;
  popupEnabled: boolean;
  /** Which style is showing (first Yes wins: 1, then 2, then 3); null = no offer */
  style: OfferStyle | null;
  title: string;
  /** Style 2 headline line */
  headline: string;
  discount: number;
  /** "₹1,000" for styles 1-2, "20%" for style 3 */
  discountText: string;
  /** Style 3 percent off */
  percent: number;
  /** Style 3 example original price in ₹ (0 = hide) */
  originalPrice: number;
  /** Style 3 example price after percent off */
  discountedPrice: number;
  condition: string;
  accessoriesEnabled: boolean;
  accessoriesTitle: string;
  accessories: Accessory[];
  accessoriesTotal: number;
}

export const INSTAGRAM_URL = "https://www.instagram.com/noorcomputers";

const num = (v: unknown, max = 100000) =>
  Math.min(max, Math.max(0, Math.round(Number(v) || 0)));

/**
 * Current special-offer + free-accessories settings (Admin > Offers).
 * Three offer styles, each with its own Yes/No. The first Yes style
 * (1, then 2, then 3) shows on the site; all No = no offer anywhere.
 * Style 1 details live in the legacy offer* fields so older saved
 * settings keep working.
 */
export function getOfferInfo(): OfferInfo {
  return getOfferInfoFromSettings(getSettings());
}

/**
 * Same offer info from any settings object. Admin > Offers uses this
 * with a forced style so its preview is the exact public popup card,
 * updating live while the owner edits (before saving).
 */
export function getOfferInfoFromSettings(
  s: Settings,
  forcedStyle?: OfferStyle
): OfferInfo {
  // Browsers that saved the old 6-item default get the client's 7-item list.
  const rawList =
    [OLD_DEFAULT_ACCESSORIES, PREV_DEFAULT_ACCESSORIES, PREV_PICTURED_ACCESSORIES, PREV_ALL_PICTURED_ACCESSORIES, PREV_GEL_ACCESSORIES].includes((s.accessoriesList ?? "").trim())
      ? NEW_DEFAULT_ACCESSORIES
      : (s.accessoriesList ?? "");
  const accessories = rawList
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, price, image] = line.split("|").map((x) => x.trim());
      return { name, price: num(price), image: image || undefined };
    })
    .filter((a) => a.name);

  // Style 1 defaults to Yes for settings saved before styles existed.
  const style1On = s.offerStyle1Enabled ?? s.offerEnabled !== false;
  const style: OfferStyle | null =
    forcedStyle ??
    (style1On ? 1 : s.offerStyle2Enabled ? 2 : s.offerStyle3Enabled ? 3 : null);

  const discount =
    style === 2 ? num(s.offerStyle2Discount) : num(s.offerDiscount);
  const percent = Math.min(90, num(s.offerStyle3Percent, 90));
  const originalPrice = num(s.offerStyle3OriginalPrice, 1000000);

  return {
    enabled: style !== null && (style === 3 ? percent > 0 : true),
    popupEnabled: s.offerPopupEnabled !== false,
    style,
    title:
      style === 2
        ? (s.offerStyle2Title ?? "").trim() || "Special laptop offer"
        : style === 3
          ? (s.offerStyle3Title ?? "").trim() || "Big discount"
          : (s.offerTitle ?? "").trim() || "Special offer",
    headline: (s.offerStyle2Headline ?? "").trim() || "Good laptops, special price",
    discount,
    discountText: style === 3 ? `${percent}%` : formatPrice(discount),
    percent,
    originalPrice,
    discountedPrice: Math.round(originalPrice * (1 - percent / 100)),
    condition:
      style === 2
        ? (s.offerStyle2Condition ?? "").trim()
        : style === 3
          ? (s.offerStyle3Condition ?? "").trim()
          : (s.offerCondition ?? "").trim(),
    accessoriesEnabled: s.accessoriesEnabled !== false && accessories.length > 0,
    accessoriesTitle:
      (s.accessoriesTitle ?? "").trim() === "6 free accessories with every laptop"
        ? `${accessories.length} free accessories with every laptop`
        : (s.accessoriesTitle ?? "").trim() ||
          `${accessories.length} free accessories with every laptop`,
    accessories,
    accessoriesTotal: accessories.reduce((sum, a) => sum + a.price, 0),
  };
}

/** Short offer line for ticker / cards / hero, per active style. */
export function offerShortLine(offer: OfferInfo): string {
  if (!offer.enabled) return "";
  if (offer.style === 3) return `${offer.percent}% OFF — ${offer.title}`;
  if (offer.style === 2)
    return offer.discount > 0
      ? `${offer.title}: ${offer.discountText} off on laptops`
      : `${offer.title}: ${offer.headline}`;
  return `${offer.title}: ${offer.discountText} off on every laptop — follow @noorcomputers on Instagram`;
}
