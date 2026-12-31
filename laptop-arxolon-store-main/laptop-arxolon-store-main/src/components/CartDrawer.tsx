import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { cartSubtotal, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { formatPrice, gstAmountOf, priceWithGst } from "../lib/format";

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setOpen = useUI((s) => s.setCartOpen);
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const navigate = useNavigate();
  const subtotal = cartSubtotal(items);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] bg-ink/60"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[100] flex h-full w-[90%] flex-col bg-white shadow-2xl sm:w-[420px]"
          >
            <div className="flex items-center justify-between border-b border-ink/8 px-5 py-4">
              <h3 className="flex items-center gap-2 text-[18px] font-extrabold text-ink">
                <ShoppingBag size={19} /> Your cart
                <span className="text-sm font-semibold text-ink/40">
                  ({items.reduce((a,i)=>a+i.qty,0)})
                </span>
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-[#EEF2F7] text-ink"
                aria-label="Close cart"
              >
                <X size={17} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="nc-empty-icon">
                  <ShoppingBag size={30} className="text-ink/30" />
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-ink">Your cart is empty</p>
                  <p className="mt-1 text-[14px] text-ink/55">
                    Add a laptop to buy it.
                  </p>
                </div>
                <button onClick={() => { setOpen(false); navigate("/shop"); }} className="nc-btn-primary w-full max-w-[280px]">
                  Browse laptops
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li key={item.itemKey} className="flex gap-3.5">
                        <Link
                          to={`/product/${item.productId}`}
                          onClick={() => setOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-ink/8 bg-[#EEF2F7]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            to={`/product/${item.productId}`}
                            onClick={() => setOpen(false)}
                            className="line-clamp-2 text-[14px] font-bold leading-snug text-ink"
                          >
                            {item.name}
                          </Link>
                          {item.configLabel && (
                        <p className="mt-0.5 text-[12px] font-bold text-ink/55">{item.configLabel}</p>
                      )}
                      <p className="mt-1 text-[15px] font-extrabold text-ink">
                            {formatPrice(item.salePrice * item.qty)}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="nc-qty">
                              <button
                                onClick={() => setQty(item.itemKey, item.qty - 1)}
                                className=""
                                aria-label="Decrease quantity"
                              >
                                <Minus size={13} />
                              </button>
                              <span className="w-6 text-center text-sm font-bold">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => setQty(item.itemKey, item.qty + 1)}
                                className=""
                                aria-label="Increase quantity"
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <button
                              onClick={() => remove(item.itemKey)}
                              className="grid h-11 w-11 place-items-center rounded-xl text-ink/45 hover:bg-[#EEF2F7] hover:text-ink"
                              aria-label="Remove item"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-ink/8 bg-white px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink/60">Subtotal before GST</span>
                    <span className="font-extrabold text-ink">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span className="text-ink/60">GST 18% extra</span>
                    <span className="font-extrabold text-ink">{formatPrice(gstAmountOf(subtotal))}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span className="font-extrabold text-ink">Total with GST</span>
                    <span className="text-[20px] font-extrabold text-ink">{formatPrice(priceWithGst(subtotal))}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink/50">25-point checked · COD booking ₹890 delivery advance alag, or pay in full with free delivery. 7 free accessories included.</p>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/checkout");
                    }}
                    className="nc-btn-primary mt-3 w-full"
                  >
                    Buy now
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/cart");
                    }}
                    className="mt-1 flex min-h-11 w-full items-center justify-center py-2 text-center text-sm font-semibold text-ink/55 transition hover:text-ink"
                  >
                    View full cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
