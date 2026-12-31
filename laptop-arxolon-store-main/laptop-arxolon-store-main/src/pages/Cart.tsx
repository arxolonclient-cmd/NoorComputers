import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cartSubtotal, useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { formatPrice, gstAmountOf, priceWithGst } from "../lib/format";

export function Cart() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();
  const subtotal = cartSubtotal(items);
  const gstAmount = gstAmountOf(subtotal);
  const totalWithGst = priceWithGst(subtotal);

  return (
    <div className="nc-page">
      <div className="nc-wrap">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>
        <h1 className="nc-title mt-3">Your cart</h1>
        <p className="nc-sub">
          {items.length === 0
            ? "Your cart is empty."
            : "Check your laptops, then tap Buy now. No account is needed."}
        </p>

        {items.length === 0 ? (
          <div className="nc-card nc-empty mt-6">
            <span className="nc-empty-icon">
              <ShoppingBag size={30} />
            </span>
            <h2 className="mt-4 text-[19px] font-extrabold text-ink">Your cart is empty</h2>
            <p className="mt-1 max-w-sm text-[14.5px] text-ink/55">
              See our laptops and tap Buy now on the one you like.
            </p>
            <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">
              Browse laptops
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_360px]">
            <div className="grid gap-3">
              {items.map((item) => (
                <article key={item.itemKey} className="nc-card flex gap-4 p-4">
                  <Link
                    to={`/product/${item.productId}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-ink/8 bg-[#EEF2F7] sm:h-28 sm:w-28"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain p-1" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/product/${item.productId}`}
                      className="line-clamp-2 text-[15.5px] font-bold leading-snug text-ink"
                    >
                      {item.name}
                    </Link>
                    {item.configLabel && (
                      <p className="mt-1 text-[13px] font-bold text-ink/70">{item.configLabel}</p>
                    )}
                    <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
                      25-point checked · Book for ₹890 on COD, or pay in full at checkout.
                    </p>
                    <p className="mt-2 text-[18px] font-extrabold text-ink">
                      {formatPrice(item.salePrice * item.qty)} <span className="text-[12.5px] text-accent-dark">+ 18% GST</span>
                    </p>
                    <p className="text-[12.5px] font-bold text-ink/55">Total with GST {formatPrice(priceWithGst(item.salePrice * item.qty))}</p>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="nc-qty" aria-label={`Quantity for ${item.name}`}>
                        <button
                          type="button"
                          onClick={() => setQty(item.itemKey, item.qty - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center text-[15px] font-extrabold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (item.qty >= item.stock) {
                              pushToast(`Only ${item.stock} unit(s) in stock.`, "error");
                              return;
                            }
                            setQty(item.itemKey, item.qty + 1);
                          }}
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          remove(item.itemKey);
                          pushToast(`Removed "${item.name}".`, "info");
                        }}
                        className="grid h-11 w-11 place-items-center rounded-xl text-ink/45 hover:bg-[#EEF2F7] hover:text-ink"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              <Link to="/shop" className="mt-1 text-[14.5px] font-bold text-ink underline underline-offset-2">
                See more laptops
              </Link>
            </div>

            <aside className="nc-card nc-card-pad lg:sticky lg:top-5">
              <h2 className="text-[18px] font-extrabold text-ink">Order summary</h2>
              <dl className="mt-4 grid gap-3 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-ink/55">Subtotal before GST</dt>
                  <dd className="font-bold text-ink">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/55">GST 18% extra</dt>
                  <dd className="font-bold text-ink">{formatPrice(gstAmount)}</dd>
                </div>
                <div className="flex justify-between border-t border-ink/8 pt-3">
                  <dt className="font-extrabold text-ink">Total with GST</dt>
                  <dd className="text-[20px] font-extrabold text-ink">{formatPrice(totalWithGst)}</dd>
                </div>
              </dl>
              <button type="button" onClick={() => navigate("/checkout")} className="nc-btn-primary mt-5 w-full">
                Buy now
              </button>
              <p className="mt-3 text-center text-[13px] leading-relaxed text-ink/55">
                Prices par 18% GST extra hai. COD par ₹890 delivery advance alag hai. Shop WhatsApp par confirm karegi.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
