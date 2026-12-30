import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";
import { formatPrice } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useUI } from "../store/ui";

interface ProductCardProps {
  product: Product;
  openDrawerOnAdd?: boolean;
}

export function ProductCard({ product, openDrawerOnAdd = false }: ProductCardProps) {
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const setCartOpen = useUI((s) => s.setCartOpen);

  const outOfStock = product.stock <= 0;
  const gallery = [product.image, ...(product.images ?? [])].filter((v, i, a) => a.indexOf(v) === i);
  const [imgIdx, setImgIdx] = useState(0);
  const timer = useRef<number | null>(null);
  const startCycle = () => {
    if (gallery.length < 2 || timer.current) return;
    timer.current = window.setInterval(() => setImgIdx((i) => (i + 1) % gallery.length), 900);
  };
  const stopCycle = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    setImgIdx(0);
  };
  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  const showCrossed = product.showCompare === "no" && (product.compareAtPrice ?? 0) > product.price;

  const handleAdd = () => {
    const result = add(product, 1);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok && openDrawerOnAdd) setCartOpen(true);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_18px_40px_-18px_rgba(8,33,74,0.35)]">
      {outOfStock && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-white/70 backdrop-blur-[2px]">
          <span className="badge bg-ink text-white">Out of Stock</span>
        </div>
      )}

      <Link
        to={`/product/${product.id}`}
        onMouseEnter={startCycle}
        onMouseLeave={stopCycle}
        onTouchStart={startCycle}
        onTouchEnd={stopCycle}
        className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-white to-paper"
      >
        <span className="badge absolute left-3 top-3 z-10 bg-ink/85 text-white backdrop-blur">{product.category}</span>
        {showCrossed && (
          <span className="badge absolute right-3 top-3 z-10 bg-accent text-white">
            Save {formatPrice((product.compareAtPrice ?? 0) - product.price)}
          </span>
        )}
        <img
          src={gallery[imgIdx]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
        />
        {gallery.length > 1 && (
          <span className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {gallery.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-4 bg-accent" : "w-1.5 bg-ink/25"}`} />
            ))}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
            {product.brand}
          </span>
          {product.rating && (
            <span className="flex items-center gap-1 text-xs font-semibold text-ink/55">
              <Star size={12} className="fill-gold text-gold" />
              {product.rating.toFixed(1)}
              <span className="text-ink/35">({product.reviews ?? 0})</span>
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 text-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug transition hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-ink/50">
          {[product.specs.cpu, product.specs.ram, product.specs.storage].filter(Boolean).join(" · ")}
        </p>

        <div className="mt-3 flex items-end justify-between gap-2">
          <span className="flex flex-col">
            {showCrossed && (
              <span className="text-sm font-semibold text-ink/40 line-through">{formatPrice(product.compareAtPrice ?? 0)}</span>
            )}
            <span className="font-display text-xl font-bold text-ink">{formatPrice(product.price)}</span>
          </span>
          <span className="pb-0.5 text-[11px] font-bold uppercase tracking-wide text-success">Warranty available</span>
        </div>

        <div className="mt-auto flex gap-2 pt-3.5">
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className="btn-dark flex-1 py-2.5 text-sm"
          >
            <ShoppingCart size={15} />
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
          <a
            href={`https://wa.me/918454804048?text=${encodeURIComponent(`Assalamualaikum, I want to ask about ${product.name} (${formatPrice(product.price)})`)}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            className="grid w-11 shrink-0 place-items-center rounded-full bg-accent text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            <MessageCircle size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
