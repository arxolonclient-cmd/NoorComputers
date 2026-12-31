import { Fragment, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Scale, ShoppingCart, X } from "lucide-react";
import { listProducts } from "../api/store";
import { formatPrice, salePriceOf, gstAmountOf, priceWithGst } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useCompare } from "../store/wishlist";
import type { Product } from "../types";

const ROWS: Array<[string, (p: Product) => string]> = [
  ["Price before GST", (p) => `${formatPrice(salePriceOf(p.price, p.discount))} + 18% GST`],
  ["GST 18%", (p) => formatPrice(gstAmountOf(salePriceOf(p.price, p.discount)))],
  ["Total with GST", (p) => formatPrice(priceWithGst(salePriceOf(p.price, p.discount)))],
  ["Brand", (p) => p.brand],
  ["Processor", (p) => p.specs.cpu ?? "—"],
  ["RAM", (p) => p.specs.ram ?? "—"],
  ["Storage", (p) => p.specs.storage ?? "—"],
  ["Screen", (p) => p.specs.display ?? "—"],
  ["Graphics", (p) => p.specs.gpu ?? "—"],
  ["Rating", (p) => p.rating ? `${p.rating.toFixed(1)} ★` : "—"],
  ["Stock", (p) => `${p.stock} in stock`],
  ["Battery", (p) => p.specs.battery ?? "Minimum 2 hours, 85%+ health"],
  ["Windows", (p) => p.specs.os ?? "Lifetime licence included"],
  ["Warranty", () => "1 year, all hardware parts"],
  ["Delivery", () => "6 to 7 days · COD Book for ₹890"],
  ["Free accessories", () => "7 free accessories included"],
];

export function Compare() {
  const ids = useCompare((s) => s.ids);
  const remove = useCompare((s) => s.remove);
  const clear = useCompare((s) => s.clear);
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();
  const products = useMemo(() => listProducts(), []);
  const items = ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const buyNow = (p: Product) => {
    const result = add(p, 1);
    if (!result.ok) {
      pushToast(result.message, "error");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="nc-page">
      <div className="nc-wrap">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>
        <h1 className="nc-title mt-3">Compare laptops</h1>
        <p className="nc-sub">See laptops side by side, then tap Buy now.</p>

        {items.length === 0 ? (
          <div className="nc-card nc-empty mt-6">
            <span className="nc-empty-icon">
              <Scale size={30} />
            </span>
            <h2 className="mt-4 text-[18px] font-extrabold text-ink">No laptop to compare</h2>
            <p className="mt-1 text-[14.5px] text-ink/55">
              Tap Compare under any laptop to add it here.
            </p>
            <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">
              Browse laptops
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <div
                className="grid"
                style={{
                  gridTemplateColumns: `minmax(74px, 0.7fr) repeat(${items.length}, minmax(0, 1fr))`,
                }}
              >
                <div className="border-b border-r border-ink/8 bg-[#EEF2F7] p-3 text-[13px] font-extrabold text-ink/55">
                  Laptop
                </div>
                {items.map((p) => (
                  <div key={p.id} className="min-w-0 border-b border-r border-ink/8 p-3 last:border-r-0">
                    <div className="relative">
                      <Link to={`/product/${p.id}`}>
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-20 w-full rounded-xl bg-[#EEF2F7] object-contain p-1 sm:h-32 sm:p-2"
                        />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${p.name} from compare`}
                        onClick={() => remove(p.id)}
                        className="absolute right-1 top-1 grid h-9 w-9 place-items-center rounded-full bg-white text-ink shadow"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <Link
                      to={`/product/${p.id}`}
                      className="mt-2 line-clamp-3 min-h-[54px] text-[13px] font-extrabold leading-snug text-ink sm:text-[15px]"
                    >
                      {p.name}
                    </Link>
                  </div>
                ))}

                {ROWS.map(([label, get], rowIndex) => (
                  <Fragment key={label}>
                    <div
                      className={`border-r border-ink/8 bg-[#F8FAFC] p-3 text-[12.5px] font-extrabold leading-snug text-ink/58 sm:text-[14px] ${
                        rowIndex < ROWS.length - 1 ? "border-b" : ""
                      }`}
                    >
                      {label}
                    </div>
                    {items.map((p) => (
                      <div
                        key={p.id}
                        className={`min-w-0 break-words border-r border-ink/8 p-3 leading-snug text-ink last:border-r-0 ${
                          rowIndex < ROWS.length - 1 ? "border-b" : ""
                        } ${
                          label === "Price"
                            ? "text-[16px] font-extrabold sm:text-[19px]"
                            : "text-[12.5px] font-semibold sm:text-[14px]"
                        }`}
                      >
                        {get(p)}
                      </div>
                    ))}
                  </Fragment>
                ))}

                <div className="border-r border-t border-ink/8 bg-[#F8FAFC] p-3" />
                {items.map((p) => (
                  <div
                    key={`${p.id}-actions`}
                    className="grid min-w-0 content-start gap-2 border-r border-t border-ink/8 p-3 last:border-r-0"
                  >
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => buyNow(p)}
                        disabled={p.stock <= 0}
                        className="nc-btn-primary min-w-0 flex-1 px-1 text-[13.5px] disabled:opacity-50 sm:text-[15px]"
                      >
                        Buy now
                      </button>
                      <button
                        type="button"
                        aria-label={`Add ${p.name} to cart`}
                        disabled={p.stock <= 0}
                        onClick={() => {
                          const r = add(p, 1);
                          pushToast(r.message, r.ok ? "success" : "error");
                        }}
                        className="grid h-[52px] w-11 shrink-0 place-items-center rounded-xl border-2 border-ink/20 text-ink disabled:opacity-50 sm:w-12"
                      >
                        <ShoppingCart size={19} />
                      </button>
                    </div>
                    <Link to={`/product/${p.id}`} className="nc-btn-outline w-full px-1 text-[14px]">
                      View
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={clear}
              className="mt-3 min-h-11 text-[14.5px] font-bold text-ink underline underline-offset-2"
            >
              Clear compare
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Compare;
