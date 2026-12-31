import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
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

  const price = salePriceOf(product.price, product.discount);
  const showOld =
    product.showCompare === "no" &&
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > price;
  const outOfStock = product.stock <= 0;
  const wished = wishIds.includes(product.id);
  const compared = compareIds.includes(product.id);

  const buyNow = () => {
    const result = add(product, qty);
    if (!result.ok) {
      pushToast(result.message, "error");
      return;
    }
    navigate("/checkout");
  };

  const addToCart = () => {
    const result = add(product, qty);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok) setCartOpen(true);
  };

  const specRows: Array<[string, string | undefined]> = [
    ["Processor", product.specs.cpu],
    ["RAM", product.specs.ram],
    ["Storage", product.specs.storage],
    ["Screen", product.specs.display],
    ["Graphics", product.specs.gpu],
    ["Windows / OS", product.specs.os],
    ["Battery", product.specs.battery],
    ["Weight", product.specs.weight],
    ["Keyboard", product.specs.keyboard],
    ["Ports", product.specs.ports],
    ["Warranty", product.specs.warranty],
  ];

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
                      ? Math.min(v + 1, images.length - 1)
                      : Math.max(v - 1, 0)
                  );
                }
                touchX.current = null;
              }}
            >
              {images.length > 0 ? (
                <img
                  src={images[Math.min(imgIdx, images.length - 1)]}
                  alt={product.name}
                  onError={() =>
                    dropBrokenImage(images[Math.min(imgIdx, images.length - 1)])
                  }
                  className="h-[300px] w-full bg-[#EEF2F7] object-contain p-4 sm:h-[380px]"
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
              {images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {images.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full ${i === imgIdx ? "w-6 bg-accent" : "w-2 bg-ink/25"}`}
                    />
                  ))}
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    aria-label={`Photo ${i + 1}`}
                    aria-pressed={i === imgIdx}
                    onClick={() => setImgIdx(i)}
                    className={`h-16 w-20 overflow-hidden rounded-xl border-2 bg-white ${
                      i === imgIdx ? "border-accent" : "border-ink/10"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      onError={() => dropBrokenImage(src)}
                      className="h-full w-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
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
              <span className="rounded bg-[#EEF2F7] px-2 py-0.5 text-[11px] font-bold tracking-wide text-ink/70">
                PREOWNED
              </span>
              <span className="text-[13px] font-semibold text-ink/55">{product.category}</span>
            </div>
            {product.specs.warranty && (
              <p className="mt-2 flex items-center gap-1.5 text-[14px] font-semibold text-ink/70">
                <ShieldCheck size={16} className="text-accent-dark" />
                {product.specs.warranty}
              </p>
            )}

            <div className="mt-4 border-t border-ink/8 pt-4">
              {showOld && (
                <p className="text-[15px] text-ink/45 line-through">
                  {formatPrice(product.compareAtPrice as number)}
                </p>
              )}
              <p className="text-[32px] font-extrabold leading-tight text-ink">
                {formatPrice(price)}
              </p>
              <p className="mt-1 text-[13.5px] text-ink/60">
                {outOfStock
                  ? "Out of stock right now. Call us to ask about this laptop."
                  : "In stock at our Kurla shop."}{" "}
                The shop will confirm stock, delivery and payment on WhatsApp.
              </p>
            </div>

            {offer.enabled && (
              <a
                href={offer.style === 1 ? INSTAGRAM_URL : "https://wa.me/918454804048"}
                target="_blank"
                rel="noreferrer"
                className="nc-rise mt-4 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3.5 text-white"
              >
                {offer.style === 1 ? <InstagramLogo className="h-9 w-9 shrink-0" /> : <WhatsAppLogo className="h-9 w-9 shrink-0" />}
                <span className="min-w-0">
                  <span className="block text-[12px] font-extrabold uppercase tracking-widest text-accent-light">
                    {offer.title}
                  </span>
                  <span className="block text-[16px] font-extrabold leading-snug">
                    {offer.style === 3
                      ? `${offer.percent}% OFF on selected laptops`
                      : offer.style === 2
                        ? offer.headline
                        : `${offer.discountText} off this laptop`}
                  </span>
                  <span className="block text-[13px] text-white/70">
                    {offer.condition || "Ask us on WhatsApp to claim"}
                  </span>
                </span>
                <ChevronRight size={20} className="ml-auto shrink-0 text-accent-light" />
              </a>
            )}

            {/* Quantity + actions */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-[14px] font-bold text-ink">Quantity</span>
              <div className="flex items-center rounded-xl border border-ink/15">
                <button
                  type="button"
                  aria-label="Less quantity"
                  onClick={() => setQty((v) => Math.max(1, v - 1))}
                  className="grid h-12 w-12 place-items-center text-ink"
                >
                  <Minus size={18} />
                </button>
                <span className="w-8 text-center text-[16px] font-bold text-ink">{qty}</span>
                <button
                  type="button"
                  aria-label="More quantity"
                  onClick={() => setQty((v) => Math.min(product.stock || 1, v + 1))}
                  className="grid h-12 w-12 place-items-center text-ink"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={buyNow}
                disabled={outOfStock}
                className="h-[54px] flex-1 rounded-xl bg-accent text-[17px] font-bold text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {outOfStock ? "Out of stock" : "Buy now"}
              </button>
              <button
                type="button"
                onClick={addToCart}
                disabled={outOfStock}
                aria-label="Add to cart"
                className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-xl border-2 border-ink/20 bg-white text-ink hover:border-ink/50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart size={22} />
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a
                href={`https://wa.me/918454804048?text=${encodeURIComponent(
                  `Hello Noor Computers, I want to ask about ${product.name} (${formatPrice(price)}).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#EEF2F7] text-[14.5px] font-bold text-ink"
              >
                <MessageCircle size={18} className="text-[#1eb85a]" /> Ask on WhatsApp
              </a>
              <button
                type="button"
                aria-pressed={compared}
                onClick={() => {
                  const now = toggleCompare(product.id);
                  pushToast(now ? "Added to compare." : "Removed from compare.", "info");
                }}
                className={`flex h-12 items-center justify-center gap-2 rounded-xl text-[14.5px] font-bold ${
                  compared ? "bg-ink text-white" : "bg-[#EEF2F7] text-ink"
                }`}
              >
                <Scale size={18} /> {compared ? "In compare" : "Compare"}
              </button>
            </div>

            {product.description && (
              <p className="mt-5 text-[14.5px] leading-relaxed text-ink/70">
                {product.description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <AccessoriesBand compact />
        </div>

        {/* Spec table */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-5" aria-label="Laptop details">
          <h2 className="text-[20px] font-extrabold text-ink">Laptop details</h2>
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
            Every laptop is quality-checked before sale and comes with warranty
            support. Confirm the exact warranty duration for this model with
            the shop on WhatsApp: +91 84548 04048.
          </p>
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
                "Yes. Every laptop is quality-checked before it is sold, and it comes with a 30-day testing guarantee.",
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
