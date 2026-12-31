import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  BadgeCheck,
  Banknote,
  Scale,
  ShieldCheck,
  Truck,
  Video,
  ShoppingCart,
  Star,
} from "lucide-react";
import { getProduct, listProducts } from "../api/store";
import { formatPrice, salePriceOf } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useUI } from "../store/ui";
import { useCompare, useRecent, useWishlist } from "../store/wishlist";
import ProductCard from "../components/ProductCard";
import AccessoriesBand from "../components/AccessoriesBand";
import { getOfferInfo, INSTAGRAM_URL } from "../lib/offers";
import {
  baseConfig,
  configPrices,
  makeConfig,
  ramDelta,
  ramOptions,
  storageDelta,
  storageOptions,
} from "../lib/config";
import { InstagramLogo, WhatsAppLogo } from "../components/SocialLogos";

/**
 * Simple product page: big photo, name, price, big Buy now,
 * details in easy words, similar laptops, sticky buy bar on mobile.
 */
export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = id ? getProduct(id) : undefined;
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const wishIds = useWishlist((s) => s.ids);
  const toggleWish = useWishlist((s) => s.toggle);
  const compareIds = useCompare((s) => s.ids);
  const toggleCompare = useCompare((s) => s.toggle);
  const pushRecent = useRecent((s) => s.push);
  const offer = getOfferInfo();

  const [qty, setQty] = useState(1);
  const [ram, setRam] = useState<number | null>(null);
  const [storage, setStorage] = useState<number | null>(null);
  const [payChoice, setPayChoice] = useState<"cod" | "full">("cod");
  const [imgIdx, setImgIdx] = useState(0);
  // Only images that actually load are shown. The angle photos exist
  // locally but are not on the live site yet, so probing each file
  // keeps broken thumbnails off the page; if the angle files are
  // uploaded later they appear automatically.
  const [images, setImages] = useState<string[]>([]);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (product) pushRecent(product.id);
    setQty(1);
    setRam(null);
    setStorage(null);
    setImgIdx(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const candidates = [product.image, ...(product.images ?? [])].filter(
      (v, i, a) => Boolean(v) && a.indexOf(v) === i
    );
    // Show the main photo straight away, then add angle photos that load.
    setImages(candidates.slice(0, 1));
    let cancelled = false;
    Promise.all(
      candidates.map(
        (src) =>
          new Promise<string | null>((resolve) => {
            const probe = new Image();
            probe.onload = () => resolve(src);
            probe.onerror = () => resolve(null);
            probe.src = src;
          })
      )
    ).then((loaded) => {
      if (cancelled) return;
      setImages(loaded.filter((src): src is string => src !== null));
      setImgIdx(0);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const dropBrokenImage = (src: string) => {
    setImages((current) => {
      const next = current.filter((item) => item !== src);
      setImgIdx((idx) => Math.min(idx, Math.max(next.length - 1, 0)));
      return next;
    });
  };

  const similar = useMemo(() => {
    if (!product) return [];
    return listProducts()
      .filter((p) => p.id !== product.id)
      .sort((a, b) => {
        const score = (p: typeof a) =>
          (p.brand === product.brand ? 2 : 0) + (p.category === product.category ? 1 : 0);
        return score(b) - score(a);
      })
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="bg-[#F6F7FA]">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <p className="text-[20px] font-bold text-ink">This laptop was not found.</p>
          <Link
            to="/shop"
            className="mt-4 inline-flex h-12 items-center rounded-xl bg-accent px-6 text-[15px] font-bold text-white"
          >
            See all laptops
          </Link>
        </div>
      </div>
    );
  }

  const base = baseConfig(product);
  const chosenRam = ram ?? base.ram;
  const chosenStorage = storage ?? base.storage;
  const config = makeConfig(product, chosenRam, chosenStorage);
  const codFee = configPrices().codFee;
  const price = salePriceOf(product.price, product.discount) + config.extra;
  const showOld =
    product.showCompare === "no" &&
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > price;
  const outOfStock = product.stock <= 0;
  const wished = wishIds.includes(product.id);
  const compared = compareIds.includes(product.id);

  const buyNow = () => {
    const result = add(product, qty, config);
    if (!result.ok) {
      pushToast(result.message, "error");
      return;
    }
    navigate(`/checkout?pay=${payChoice}`);
  };

  const addToCart = () => {
    const result = add(product, qty, config);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok) setCartOpen(true);
  };

  const specRows: Array<[string, string | undefined]> = [
    ["Processor", product.specs.cpu],
    ["RAM", `${chosenRam}GB RAM`],
    ["Storage", `${chosenStorage}GB SSD`],
    ["Screen", product.specs.display],
    ["Graphics", product.specs.gpu],
    ["Weight", product.specs.weight],
    ["Keyboard", product.specs.keyboard],
    ["Ports", product.specs.ports],
    ["Battery", product.specs.battery ?? "Minimum 2 hours, health 85% or more"],
    ["Windows", product.specs.os ?? "Lifetime licence included"],
    ["Warranty", "1 year, all hardware parts"],
    ["In the box", "Laptop, charger and 7 free accessories"],
  ];

  // Sample-style gallery: always 4 views under the main photo. Extra angle
  // photos are used when they exist; otherwise close-up views of the main
  // photo (screen / keyboard / side) fill the thumbnail strip.
  const viewStyles = [
    { label: "Front angle", cls: "", bg: "linear-gradient(145deg,#EEF2F7,#FFFFFF)" },
    { label: "Keyboard & ports", cls: "", bg: "linear-gradient(145deg,#FFF1DE,#FFFFFF)" },
    { label: "Other side", cls: "", bg: "linear-gradient(145deg,#E7F0FF,#FFFFFF)" },
    { label: "Side profile", cls: "", bg: "linear-gradient(145deg,#EAF6EE,#FFFFFF)" },
  ];
  const fallbackCls = ["", "-scale-x-100", "rotate-[-2deg] scale-[.96]", "scale-x-[-.96] rotate-[2deg]"];
  const views = images.length
    ? viewStyles.map((v, i) => ({ ...v, src: images[i] ?? images[0], cls: images[i] ? v.cls : fallbackCls[i] }))
    : [];
  const activeView = views[Math.min(imgIdx, Math.max(views.length - 1, 0))];

  return (
    <div className="bg-[#F6F7FA]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-[216px] pt-4 sm:px-6 md:pb-14 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] font-semibold text-ink/55">
          <Link to="/" className="flex items-center gap-1 hover:text-ink">
            <ArrowLeft size={15} /> Home
          </Link>
          <ChevronRight size={14} />
          <Link to="/shop" className="hover:text-ink">Laptops</Link>
          <ChevronRight size={14} />
          <span className="line-clamp-1 text-ink">{product.brand}</span>
        </nav>

        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div
              className="relative overflow-hidden rounded-2xl border border-ink/10 bg-white"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 40) {
                  setImgIdx((v) =>
                    dx < 0
                      ? Math.min(v + 1, views.length - 1)
                      : Math.max(v - 1, 0)
                  );
                }
                touchX.current = null;
              }}
            >
              {activeView ? (
                <img
                  src={activeView.src}
                  alt={`${product.name} — ${activeView.label}`}
                  onError={() => dropBrokenImage(activeView.src)}
                  style={{ background: activeView.bg }}
                  className={`h-[300px] w-full object-contain p-4 transition-transform duration-300 sm:h-[380px] ${activeView.cls}`}
                />
              ) : (
                <div className="grid h-[300px] w-full place-items-center bg-[#EEF2F7] p-4 text-[15px] font-semibold text-ink/55 sm:h-[380px]">
                  Photo coming soon
                </div>
              )}
              <button
                type="button"
                aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
                aria-pressed={wished}
                onClick={() => {
                  const now = toggleWish(product.id);
                  pushToast(now ? "Saved to wishlist." : "Removed from wishlist.", "info");
                }}
                className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm"
              >
                <Heart size={20} className={wished ? "fill-accent text-accent" : ""} />
              </button>
              {activeView && <span className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1 text-[12px] font-bold text-white">{activeView.label}</span>}
              {views.length > 1 && (
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {views.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full ${i === imgIdx ? "w-6 bg-accent" : "w-2 bg-ink/25"}`}
                    />
                  ))}
                </div>
              )}
            </div>
            {views.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {views.map((view, i) => (
                  <button
                    key={view.label + i}
                    type="button"
                    aria-label={view.label}
                    aria-pressed={i === imgIdx}
                    onClick={() => setImgIdx(i)}
                    className={`overflow-hidden rounded-xl border-2 bg-white ${
                      i === imgIdx ? "border-accent" : "border-ink/10"
                    }`}
                  >
                    <img
                      src={view.src}
                      alt={view.label}
                      onError={() => dropBrokenImage(view.src)}
                      style={{ background: view.bg }}
                      className={`h-[calc(100%-18px)] w-full object-contain p-1 ${view.cls}`}
                    />
                    <span className="block bg-white px-1 py-0.5 text-[10px] font-bold leading-tight text-ink/65">{view.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Full details right below the photo, Amazon-style — fills the space under the gallery */}
            <section className="mt-4 rounded-2xl border border-ink/10 bg-white p-5" aria-label="About this laptop">
              <h2 className="text-[19px] font-extrabold text-ink">About this laptop</h2>
              {product.description && (
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink/70">{product.description}</p>
              )}
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink/70">
                Your chosen size: <strong className="text-ink">{config.label}</strong> at{" "}
                <strong className="text-ink">{formatPrice(price)}</strong>. We fit exactly this
                RAM and SSD before your laptop is sent, and every laptop passes our{" "}
                <strong className="text-ink">25-point check</strong> — screen, keyboard, ports,
                hinge, speakers, battery and more — before it is sold.
              </p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-ink/75">
                {[
                  `${product.specs.cpu ?? "Fast processor"} with ${chosenRam}GB RAM and ${chosenStorage}GB SSD — quick to start, smooth for daily work`,
                  product.specs.display ? `${product.specs.display} screen, easy on the eyes for study and office` : "Clear, comfortable screen for study and office",
                  "25-point checked: screen, keyboard, ports, hinge, speakers and battery",
                  "1-year warranty on all hardware parts, from the day it is delivered",
                  "See this exact laptop live on a WhatsApp video call before buying",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <BadgeCheck size={17} className="mt-0.5 shrink-0 text-accent-dark" /> {line}
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#EEF2F7] p-4">
                  <p className="text-[14px] font-extrabold text-ink">What is in the box</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13.5px] text-ink/70">
                    <li>{product.name} ({config.label})</li>
                    <li>Original adapter with power cable</li>
                    <li>7 free accessories</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-[#EEF2F7] p-4">
                  <p className="text-[14px] font-extrabold text-ink">7 free accessories</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink/70">
                    Customized bag, original adapter, laptop stand, mouse, mouse pad,
                    keyboard protector and cleaning kit — free with every laptop.
                  </p>
                </div>
              </div>
              <dl className="mt-4 divide-y divide-ink/6">
                {specRows.filter(([, v]) => v).slice(0, 6).map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[120px_1fr] gap-3 py-2 text-[13.5px]">
                    <dt className="font-bold text-ink/55">{label}</dt>
                    <dd className="font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-ink px-4 py-3 text-[13.5px] leading-relaxed text-white">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent-light" />
                1-year warranty, free pick and drop all over India, and a dedicated engineer
                if anything goes wrong — every step is free.
              </p>
            </section>
          </div>

          {/* Info */}
          <div className="rounded-2xl border border-ink/10 bg-white p-5">
            <h1 className="pr-14 text-[24px] font-extrabold leading-tight text-ink md:pr-0">{product.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {typeof product.rating === "number" && (
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-ink/70">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)}
                  {typeof product.reviews === "number" && (
                    <span className="font-normal text-ink/50">({product.reviews} reviews)</span>
                  )}
                </span>
              )}
              <span className="rounded bg-[#EEF2F7] px-2 py-0.5 text-[11px] font-bold tracking-wide text-ink/70">PREOWNED</span>
              <span className="text-[13px] font-semibold text-ink/55">{product.category}</span>
            </div>
            <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[13px] font-extrabold text-white">
              <BadgeCheck size={16} className="text-accent-light" /> Actual photos · 1 Year Warranty · 25-point check
            </p>
            {product.specs.warranty && (
              <p className="mt-2 flex items-center gap-1.5 text-[14px] font-semibold text-ink/70">
                <ShieldCheck size={16} className="text-accent-dark" /> {product.specs.warranty}
              </p>
            )}
            <div className="mt-4 border-t border-ink/8 pt-4">
              {showOld && <p className="text-[15px] text-ink/45 line-through">{formatPrice(product.compareAtPrice as number)}</p>}
              <p className="text-[32px] font-extrabold leading-tight text-ink">
                {formatPrice(price)}{" "}
                {showOld && <span className="text-[17px] font-bold text-ink/45 line-through">{formatPrice(product.compareAtPrice as number)}</span>}
              </p>
              {showOld && <p className="mt-1 text-[13.5px] font-bold text-accent-dark">You save {formatPrice((product.compareAtPrice as number) - price)}</p>}
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[["25", "points checked"], ["1 year", "full warranty"], ["6 to 7", "days to deliver"]].map(([a, b]) => (
                  <div key={b} className="rounded-xl bg-[#EEF2F7] px-2 py-2.5">
                    <p className="text-[17px] font-extrabold text-ink">{a}</p>
                    <p className="text-[11.5px] font-semibold text-ink/55">{b}</p>
                  </div>
                ))}
              </div>
              <p className="mt-1 text-[13.5px] font-semibold text-ink/70">
                {config.label}
                {config.extra !== 0 && <> · {config.extra > 0 ? "+" : "−"}{formatPrice(Math.abs(config.extra))} for your chosen size</>}
              </p>
              <p className="mt-1 text-[13.5px] text-ink/60">
                {outOfStock ? "Out of stock right now. Call us to ask about this laptop." : "In stock at our Kurla shop."}{" "}
                The shop will confirm stock, delivery and payment on WhatsApp.
              </p>
            </div>
            {offer.enabled && (
              <a href={offer.style === 1 ? INSTAGRAM_URL : "https://wa.me/918454804048"} target="_blank" rel="noreferrer" className="nc-rise mt-4 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3.5 text-white">
                {offer.style === 1 ? <InstagramLogo className="h-9 w-9 shrink-0" /> : <WhatsAppLogo className="h-9 w-9 shrink-0" />}
                <span className="min-w-0">
                  <span className="block text-[12px] font-extrabold uppercase tracking-widest text-accent-light">{offer.title}</span>
                  <span className="block text-[16px] font-extrabold leading-snug">
                    {offer.style === 3 ? `${offer.percent}% OFF on selected laptops` : offer.style === 2 ? offer.headline : `${offer.discountText} off this laptop`}
                  </span>
                  <span className="block text-[13px] text-white/70">{offer.condition || "Ask us on WhatsApp to claim"}</span>
                </span>
                <ChevronRight size={20} className="ml-auto shrink-0 text-accent-light" />
              </a>
            )}
            <div className="mt-5 rounded-2xl border border-ink/10 bg-[#F6F7FA] p-4">
              <p className="text-[15px] font-extrabold text-ink">Choose your RAM</p>
              <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="RAM">
                {ramOptions(product).map((gb) => {
                  const d = ramDelta(product, gb);
                  const active = chosenRam === gb;
                  return (
                    <button key={gb} type="button" role="radio" aria-checked={active} onClick={() => setRam(gb)} className={`min-h-[56px] rounded-xl border-2 px-3 py-2 text-left ${active ? "border-accent bg-white" : "border-ink/12 bg-white/60"}`}>
                      <span className="block text-[16px] font-extrabold text-ink">{gb}GB RAM</span>
                      <span className="block text-[12.5px] font-semibold text-ink/55">{d === 0 ? "Included in price" : d > 0 ? `+${formatPrice(d)}` : `−${formatPrice(Math.abs(d))}`}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-[15px] font-extrabold text-ink">Choose your storage (SSD)</p>
              <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Storage">
                {storageOptions(product).map((gb) => {
                  const d = storageDelta(product, gb);
                  const active = chosenStorage === gb;
                  return (
                    <button key={gb} type="button" role="radio" aria-checked={active} onClick={() => setStorage(gb)} className={`min-h-[56px] rounded-xl border-2 px-2 py-2 text-left ${active ? "border-accent bg-white" : "border-ink/12 bg-white/60"}`}>
                      <span className="block text-[15px] font-extrabold text-ink">{gb}GB</span>
                      <span className="block text-[12px] font-semibold text-ink/55">{d === 0 ? "Included" : d > 0 ? `+${formatPrice(d)}` : `−${formatPrice(Math.abs(d))}`}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/60">We fit exactly this RAM and SSD before your laptop is sent. Price above changes as soon as you tap an option.</p>
            </div>
            <div className="mt-4 rounded-2xl bg-ink p-4 text-white">
              <p className="flex items-center gap-2 text-[19px] font-extrabold"><Truck size={21} className="text-accent-light" /> Book for {formatPrice(codFee)}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-white/75">Cash on delivery par sirf {formatPrice(codFee)} delivery charge pehle advance dena hoga. Balance ghar par delivery ke waqt dein.</p>
              <p className="mt-2 text-[13px] font-semibold text-white/80">Expected delivery {new Date(Date.now() + 6 * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} – {new Date(Date.now() + 7 * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} if you order today.</p>
              <p className="mt-3 text-[13px] font-extrabold uppercase tracking-widest text-accent-light">Choose how to pay</p>
              <div className="mt-2 grid gap-2" role="radiogroup" aria-label="Choose how to pay">
                <button type="button" role="radio" aria-checked={payChoice === "cod"} onClick={() => setPayChoice("cod")} className={`flex min-h-[56px] items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left ${payChoice === "cod" ? "border-accent bg-white text-ink" : "border-white/25 bg-white/5 text-white"}`}>
                  <Truck size={20} className="shrink-0" />
                  <span>
                    <span className="block text-[15px] font-extrabold">Cash on delivery</span>
                    <span className={`block text-[12.5px] ${payChoice === "cod" ? "text-ink/60" : "text-white/65"}`}>{formatPrice(codFee)} advance now · {formatPrice(price)} at home</span>
                  </span>
                </button>
                <button type="button" role="radio" aria-checked={payChoice === "full"} onClick={() => setPayChoice("full")} className={`flex min-h-[56px] items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left ${payChoice === "full" ? "border-accent bg-white text-ink" : "border-white/25 bg-white/5 text-white"}`}>
                  <Banknote size={20} className="shrink-0" />
                  <span>
                    <span className="block text-[15px] font-extrabold">Full payment</span>
                    <span className={`block text-[12.5px] ${payChoice === "full" ? "text-ink/60" : "text-white/65"}`}>Pay {formatPrice(price)} in full — shop confirms on WhatsApp</span>
                  </span>
                </button>
              </div>
            </div>
            <a href={`https://wa.me/918454804048?text=${encodeURIComponent(`Hello Noor Computers, I want to see ${product.name} (${config.label}, ${formatPrice(price)}) on a video call before buying. Please tell me a good time.`)}`} target="_blank" rel="noreferrer" className="mt-4 flex min-h-[56px] items-center gap-3 rounded-2xl border-2 border-[#1eb85a]/50 bg-[#eafaf0] px-4 py-3 text-ink">
              <Video size={24} className="shrink-0 text-[#128c4a]" />
              <span>
                <span className="block text-[15.5px] font-extrabold">See on video call before buying</span>
                <span className="block text-[13px] text-ink/60">We show you this exact laptop live on WhatsApp — screen, keyboard, ports, battery.</span>
              </span>
              <ChevronRight size={20} className="ml-auto shrink-0 text-[#128c4a]" />
            </a>
            <div className="mt-5 flex items-center gap-3">
              <span className="text-[14px] font-bold text-ink">Quantity</span>
              <div className="flex items-center rounded-xl border border-ink/15">
                <button type="button" aria-label="Less quantity" onClick={() => setQty((v) => Math.max(1, v - 1))} className="grid h-12 w-12 place-items-center text-ink"><Minus size={18} /></button>
                <span className="w-8 text-center text-[16px] font-bold text-ink">{qty}</span>
                <button type="button" aria-label="More quantity" onClick={() => setQty((v) => Math.min(product.stock || 1, v + 1))} className="grid h-12 w-12 place-items-center text-ink"><Plus size={18} /></button>
              </div>
            </div>
            <div className="mt-4 flex gap-2.5">
              <button type="button" onClick={buyNow} disabled={outOfStock} className="h-[54px] flex-1 rounded-xl bg-accent text-[17px] font-bold text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50">
                {outOfStock ? "Out of stock" : "Buy now"}
              </button>
              <button type="button" onClick={addToCart} disabled={outOfStock} aria-label="Add to cart" className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-xl border-2 border-ink/20 bg-white text-ink hover:border-ink/50 disabled:cursor-not-allowed disabled:opacity-50">
                <ShoppingCart size={22} />
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a href={`https://wa.me/918454804048?text=${encodeURIComponent(`Hello Noor Computers, I want to ask about ${product.name} (${config.label}, ${formatPrice(price)}).`)}`} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EEF2F7] text-[14.5px] font-bold text-ink">
                <MessageCircle size={18} className="text-[#1eb85a]" /> Ask on WhatsApp
              </a>
              <button type="button" aria-pressed={compared} onClick={() => { const now = toggleCompare(product.id); pushToast(now ? "Added to compare." : "Removed from compare.", "info"); }} className={`flex h-12 items-center justify-center gap-2 rounded-xl text-[14.5px] font-bold ${compared ? "bg-ink text-white" : "bg-[#EEF2F7] text-ink"}`}>
                <Scale size={18} /> {compared ? "In compare" : "Compare"}
              </button>
            </div>
          </div>
        </div>

        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-5"><h2 className="text-[20px] font-extrabold text-ink">After you pay</h2><ol className="mt-3 grid gap-3 sm:grid-cols-3">{[["We keep your laptop aside","Your order is confirmed and one is held in your name."],["We pack and send it","You can follow the parcel on this website."],["It reaches you in 6 to 7 days","Your 1-year warranty starts that day."]].map(([a,b],i)=>(<li key={a} className="rounded-2xl bg-[#EEF2F7] p-4"><span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-extrabold text-ink">{i+1}</span><p className="mt-2 font-bold text-ink">{a}</p><p className="mt-1 text-[13.5px] text-ink/60">{b}</p></li>))}</ol><p className="mt-4 text-[14px] font-bold text-ink">Good for</p><div className="mt-2 flex flex-wrap gap-2">{["Good for students","Good for office & business","Good for coding & dev","Good for everyday use"].map(x=>(<span key={x} className="rounded-full border border-ink/15 px-3.5 py-2 text-[13px] font-semibold text-ink">{x}</span>))}</div></section>
        <div className="mt-6">
          <AccessoriesBand compact />
        </div>

        {/* Spec table */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-5" aria-label="Laptop details">
          <h2 className="text-[20px] font-extrabold text-ink">Full configuration</h2>
          <dl className="mt-3 divide-y divide-ink/6">
            {specRows
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div key={label} className="grid grid-cols-[130px_1fr] gap-3 py-2.5 text-[14.5px]">
                  <dt className="font-bold text-ink/55">{label}</dt>
                  <dd className="font-semibold text-ink">{value}</dd>
                </div>
              ))}
          </dl>
          <p className="mt-4 rounded-xl bg-[#EEF2F7] px-4 py-3 text-[13.5px] leading-relaxed text-ink/70">
            Every laptop is 25-point checked before sale and comes with a 1-year warranty on all hardware parts. Questions? WhatsApp +91 84548 04048.
          </p>
        </section>

        {/* Warranty — what is covered */}
        <section className="mt-6 rounded-2xl bg-ink p-5 text-white" aria-label="Warranty, what is covered">
          <p className="text-[12px] font-bold uppercase tracking-widest text-accent-light">
            Warranty &amp; support
          </p>
          <h2 className="mt-1.5 text-[22px] font-extrabold">What is covered</h2>
          <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-white/75">
            1 year full warranty — all hardware parts, from the day it is delivered. Something goes wrong? This is exactly what we do, in this order, and every step is free: a dedicated engineer helps you, free pick and drop all over India, we replace the faulty part, we replace the whole laptop if needed, or you pick another matching model.
          </p>
          <ul className="mt-4 grid gap-2.5 text-[14.5px] sm:grid-cols-2">
            {[
              "A dedicated engineer, assigned to you",
              "Free pick and drop, all over India",
              "We replace the faulty part — genuine part, no cost",
              "We replace the whole laptop, or you pick another model",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2 rounded-xl bg-white/8 px-3.5 py-3">
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-accent-light" /> {line}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13.5px] leading-relaxed text-white/65">
            Not covered: physical damage (drops, dents, cracked screen or
            body), liquid damage, damage from repair done somewhere else, and
            gradual loss of battery backup with use.
          </p>
          <Link to="/warranty" className="mt-4 inline-flex h-12 items-center rounded-xl bg-white px-5 text-[15px] font-bold text-ink">
            Read the full warranty policy →
          </Link>
        </section>

        {/* Simple questions */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-5" aria-label="Questions">
          <h2 className="text-[20px] font-extrabold text-ink">Questions people ask</h2>
          <div className="mt-3 divide-y divide-ink/6">
            {[
              [
                "How do I buy this laptop?",
                "Tap Buy now, fill your name and phone number, and send. We will confirm stock, delivery and payment with you on WhatsApp.",
              ],
              [
                "Is this laptop checked?",
                "Yes. Every laptop passes a 25-point check before it is sold, and it comes with a 1-year warranty on all hardware parts.",
              ],
              [
                "Can I see it on a video call first?",
                "Yes. Tap the video call button above and we will show you this exact laptop live on WhatsApp before you buy.",
              ],
              [
                `How does Book for ${formatPrice(codFee)} work?`,
                `On cash on delivery, only the ${formatPrice(codFee)} delivery charge is paid in advance. The balance shown at checkout is paid at home when it is delivered. Or choose full payment if you prefer.`,
              ],
              [
                "Can I see the laptop first?",
                "Yes. Visit our shop at Phoenix Paragon Plaza, Kurla West, Mumbai, or ask us on WhatsApp.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="py-3">
                <summary className="cursor-pointer text-[15px] font-bold text-ink">{q}</summary>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink/65">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Similar */}
        <section className="mt-8" aria-label="Similar laptops">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-[24px] font-extrabold text-ink">Similar laptops</h2>
            <Link to="/shop" className="flex items-center gap-0.5 text-[14px] font-bold text-accent-dark">
              View all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky buy bar (mobile, above bottom nav) */}
      <div className="fixed inset-x-0 bottom-16 z-[70] border-t border-ink/10 bg-white px-4 py-2.5 md:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            {showOld && (
              <p className="text-[12px] leading-none text-ink/45 line-through">
                {formatPrice(product.compareAtPrice as number)}
              </p>
            )}
            <p className="text-[20px] font-extrabold leading-tight text-ink">
              {formatPrice(price)}
            </p>
          </div>
          <button
            type="button"
            onClick={buyNow}
            disabled={outOfStock}
            className="h-[52px] flex-1 rounded-xl bg-accent text-[17px] font-bold text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {outOfStock ? "Out of stock" : "Buy now"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
