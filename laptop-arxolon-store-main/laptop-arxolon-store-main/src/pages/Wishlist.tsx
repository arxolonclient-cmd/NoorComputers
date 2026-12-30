import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Heart } from "lucide-react";
import { listProducts } from "../api/store";
import { useWishlist } from "../store/wishlist";
import ProductCard from "../components/ProductCard";

export function Wishlist() {
  const ids = useWishlist((s) => s.ids);
  const products = useMemo(() => listProducts(), []);
  const items = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="nc-page">
      <div className="nc-wrap">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>
        <h1 className="nc-title mt-3">Wishlist</h1>
        <p className="nc-sub">
          {items.length === 0
            ? "Laptops you saved with the heart button."
            : `${items.length} saved laptop${items.length === 1 ? "" : "s"}. Tap Buy now when you are ready.`}
        </p>
        {items.length === 0 ? (
          <div className="nc-card nc-empty mt-6">
            <span className="nc-empty-icon">
              <Heart size={30} />
            </span>
            <h2 className="mt-4 text-[18px] font-extrabold text-ink">No saved laptop yet</h2>
            <p className="mt-1 text-[14.5px] text-ink/55">
              Tap the heart on any laptop to save it here.
            </p>
            <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">
              Browse laptops
            </Link>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
