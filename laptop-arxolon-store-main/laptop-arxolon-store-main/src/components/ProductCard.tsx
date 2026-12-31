import { Link, useNavigate } from "react-router-dom";
import { BadgeCheck, Heart, Scale, ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";
import { formatPrice, salePriceOf, gstAmountOf, priceWithGst } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useUI } from "../store/ui";
import { useCompare, useWishlist } from "../store/wishlist";
import { getOfferInfo } from "../lib/offers";

interface ProductCardProps {
  product: Product;
  openDrawerOnAdd?: boolean;
}

/**
 * Simple shopping-first card (sample structure, Noor data):
 * photo, name, short specs, price, then a big easy-to-touch
 * "Buy now" button with an outlined cart button right beside it,
 * and a quiet Compare button below.
 */
export function ProductCard({ product, openDrawerOnAdd = false }: ProductCardProps) {
  const navigate = useNavigate();
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const wishIds = useWishlist((s) => s.ids);
  const toggleWish = useWishlist((s) => s.toggle);
  const compareIds = useCompare((s) => s.ids);
  const toggleCompare = useCompare((s) => s.toggle);

  const outOfStock = product.stock <= 0;
  const price = salePriceOf(product.price, product.discount);
  const showOld =
    product.showCompare === "no" &&
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > price;
  const wished = wishIds.includes(product.id);
  const compared = compareIds.includes(product.id);
  const offer = getOfferInfo();
  const specLine = [product.specs.cpu, product.specs.ram, product.specs.storage, product.specs.display?.match(/[\d.]+-inch/)?.[0]]
    .filter(Boolean)
    .join(" · ");

  const buyNow = () => {
    const result = add(product, 1);
    if (!result.ok) {
      pushToast(result.message, "error");
      return;
    }
    navigate("/checkout");
  };

  const addToCart = () => {
    const result = add(product, 1);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok && openDrawerOnAdd) setCartOpen(true);
  };

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <div className="relative bg-[#EEF2F7]">
        <Link to={`/product/${product.id}`} aria-label={`See ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-[132px] w-full object-contain p-2 sm:h-[150px]"
          />
        </Link>
        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={wished}
          onClick={() => {
            const now = toggleWish(product.id);
            pushToast(now ? "Saved to wishlist." : "Removed from wishlist.", "info");
          }}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm"
        >
          <Heart size={17} className={wished ? "fill-accent text-accent" : ""} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 min-h-[40px] text-[15px] font-bold leading-snug text-ink"
        >
          {product.name}
        </Link>
        {specLine && (
          <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-ink/55">{specLine}</p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          {typeof product.rating === "number" && (
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink/70">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
          )}
          <span className="rounded bg-[#EEF2F7] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-ink/70">
            PREOWNED
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10.5px] font-extrabold text-white">
            <BadgeCheck size={12} className="text-accent-light" /> 25-point check
          </span>
        </div>
        {product.specs.warranty && (
          <p className="mt-1 text-[12px] text-ink/55">{product.specs.warranty}</p>
        )}
        {(offer.enabled || offer.accessoriesEnabled) && (
          <p className="mt-1.5 text-[12px] font-bold leading-snug text-accent-dark">
            {offer.enabled && <>{offer.style === 3 ? `${offer.percent}% OFF offer` : offer.style === 2 ? `${offer.discountText} off offer` : `${offer.discountText} off on Instagram follow`}</>}
            {offer.enabled && offer.accessoriesEnabled && " · "}
            {offer.accessoriesEnabled && <>+ {offer.accessories.length} free accessories</>}
          </p>
        )}

        <div className="mt-auto pt-2">
          {showOld && (
            <p className="text-[13px] text-ink/45 line-through">
              {formatPrice(product.compareAtPrice as number)}
            </p>
          )}
          <p className="text-[19px] font-extrabold leading-tight text-ink">
            {formatPrice(price)} <span className="text-[12.5px] font-extrabold text-accent-dark">+ 18% GST</span>
          </p>
          <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-ink/55">
            GST {formatPrice(gstAmountOf(price))} · Total with GST {formatPrice(priceWithGst(price))}
          </p>

          {/* Big Buy now + outlined cart beside it — easy to touch on mobile */}
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              onClick={buyNow}
              disabled={outOfStock}
              className="h-[52px] flex-1 rounded-xl bg-accent text-[16.5px] font-extrabold transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              {outOfStock ? "Out of stock" : "Buy now"}
            </button>
            <button
              type="button"
              onClick={addToCart}
              disabled={outOfStock}
              aria-label={`Add ${product.name} to cart`}
              className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-xl border-2 border-ink/20 bg-white text-ink transition hover:border-ink/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart size={20} />
            </button>
          </div>

          <button
            type="button"
            aria-pressed={compared}
            onClick={() => {
              const now = toggleCompare(product.id);
              pushToast(
                now ? "Added to compare." : "Removed from compare.",
                "info"
              );
            }}
            className={`mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold transition ${
              compared
                ? "bg-ink text-white"
                : "bg-[#EEF2F7] text-ink/70 hover:text-ink"
            }`}
          >
            <Scale size={15} />
            {compared ? "In compare" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
