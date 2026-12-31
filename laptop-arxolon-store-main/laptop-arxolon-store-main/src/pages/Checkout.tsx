import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Banknote, ChevronLeft, MessageCircle, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { cartSubtotal, useCart } from "../store/cart";
import { placeOrder } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { formatPrice } from "../lib/format";
import { configPrices } from "../lib/config";
import { getOfferInfo } from "../lib/offers";


interface Errors {
  [key: string]: string;
}

export function Checkout() {
  const items = useCart((s) => s.items);
  const clearCart = useCart((s) => s.clear);
  const setQty = useCart((s) => s.setQty);
  const user = useAuth((s) => s.user);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    notes: "",
  });
  const [searchParams] = useSearchParams();
  const [payChoice, setPayChoice] = useState<"cod" | "full">(
    searchParams.get("pay") === "full" ? "full" : "cod"
  );
  const [errors, setErrors] = useState<Errors>({});
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const placedRef = useRef(false);

  const rawSubtotal = cartSubtotal(items);
  const offer = getOfferInfo();
  const couponDiscount = couponApplied && offer.enabled ? Math.min(1000, rawSubtotal) : 0;
  const subtotal = rawSubtotal - couponDiscount;
  const payable = subtotal;
  const codFee = configPrices().codFee;
  const total = payChoice === "cod" ? payable + codFee : payable;
  const waOrderText = [
    "Hello Noor Computers, I want to order:",
    ...items.map(
      (i) => `• ${i.name}${i.configLabel ? ` (${i.configLabel})` : ""} x${i.qty} — ${formatPrice(i.salePrice * i.qty)}`
    ),
    couponApplied ? `Coupon NOOR1000 applied: −${formatPrice(couponDiscount)}.` : "",
    `Subtotal: ${formatPrice(rawSubtotal)}.${couponApplied ? ` Coupon: -${formatPrice(couponDiscount)}.` : ""} Total: ${formatPrice(payable)}.`,
    payChoice === "cod"
      ? `Payment: Cash on delivery. Book for ${formatPrice(codFee)} advance (delivery charge only), ${formatPrice(payable)} to courier at home. Grand total ${formatPrice(total)}.`
      : `Payment: Full payment ${formatPrice(total)} (delivery free).`,
    form.name.trim() ? `Name: ${form.name.trim()}` : "",
    form.city.trim() ? `City: ${form.city.trim()} ${form.pincode.trim()} ${form.state.trim()}` : "",
  ].filter(Boolean).join("\n");

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    // Email is optional (shop confirms on WhatsApp); check it only if typed.
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address, or leave it blank.";
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15)
      e.phone = "Enter a valid phone number (e.g. +91 98765 43210).";
    if (form.address.trim().length < 5)
      e.address = "Enter your delivery address.";
    if (!form.city.trim()) e.city = "Enter your city.";
    // PIN is optional; if typed it must be a 6-digit Indian PIN.
    if (form.pincode.trim() && !/^\d{6}$/.test(form.pincode.trim()))
      e.pincode = "PIN code should be 6 digits, or leave it blank.";
    setErrors(e);
    return e;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (placedRef.current) return;
    if (!items.length) {
      pushToast("Your cart is empty.", "error");
      navigate("/shop");
      return;
    }
    // If the customer typed NOOR1000 but forgot to tap Apply, apply it now.
    if (!couponApplied && coupon.trim().toUpperCase() === "NOOR1000" && offer.enabled) {
      setCouponApplied(true);
      pushToast("Coupon applied — you saved ₹1,000 🎉", "success");
    }
    const fieldErrors = validate();
    const firstError = Object.entries(fieldErrors)[0];
    if (firstError) {
      pushToast(firstError[1], "error");
      const el = document.getElementById(`co-${firstError[0]}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => el?.focus(), 350);
      return;
    }

    setSubmitting(true);
    const result = placeOrder({
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        image: i.image,
        price: i.price,
        salePrice: i.salePrice,
        qty: i.qty,
        configLabel: i.configLabel,
      })),
      customer: {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
      },
      paymentMethod: payChoice,
      discount: couponApplied || (coupon.trim().toUpperCase() === "NOOR1000" && offer.enabled) ? Math.min(1000, rawSubtotal) : 0,
      notes: [
        payChoice === "cod"
          ? `COD: ${formatPrice(codFee)} advance, ${formatPrice(payable)} at home`
          : `Full payment ${formatPrice(total)}`,
        form.notes.trim(),
      ].filter(Boolean).join(" · "),
    });
    setSubmitting(false);

    if (result.ok) {
      placedRef.current = true;
      clearCart();
      pushToast(`Order ${result.order.id} placed successfully!`, "success");
      navigate(`/order-success/${result.order.id}`);
    } else {
      pushToast(result.error, "error");
    }
  };

  if (!items.length) {
    return (
      <div className="nc-page">
        <div className="nc-wrap nc-wrap-narrow">
          <div className="nc-card nc-empty">
            <span className="nc-empty-icon"><ShoppingBag size={30} /></span>
            <h1 className="mt-4 text-[20px] font-extrabold text-ink">Your cart is empty</h1>
            <p className="mt-1 text-[14.5px] text-ink/55">Add a laptop first, then come back here.</p>
            <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">Browse laptops</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nc-page"><div className="nc-wrap">
      <nav className="nc-breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="flex items-center gap-1"><ChevronLeft size={16} /> Home</Link>
        <span>/</span>
        <Link to="/cart">Cart</Link>
        <span>/</span>
        <span className="text-ink">Checkout</span>
      </nav>
      <h1 className="nc-title mt-3">Checkout</h1>
      <p className="nc-sub">Fill your name and phone number. The shop will confirm stock, delivery and payment on WhatsApp.</p>

      <form id="checkout-form" onSubmit={handleSubmit} className="mt-6 grid items-start gap-5 pb-24 lg:grid-cols-[1fr_380px] lg:pb-0">
        {/* Form */}
        <div className="grid gap-5">
          <section className="nc-card nc-card-pad">
            <h2 className="text-[18px] font-extrabold text-ink">Delivery address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="nc-label" htmlFor="co-name">Full name *</label>
                <input
                  id="co-name"
                  className="nc-input"
                  value={form.name}
                  onChange={(e) => set("name")(e.target.value)}
                  placeholder="Your full name"
                />
                {errors.name && <p className="nc-error">{errors.name}</p>}
              </div>
              <div>
                <label className="nc-label" htmlFor="co-email">Email (optional)</label>
                <input
                  id="co-email"
                  type="email"
                  className="nc-input"
                  value={form.email}
                  onChange={(e) => set("email")(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="nc-error">{errors.email}</p>}
              </div>
              <div>
                <label className="nc-label" htmlFor="co-phone">Phone / WhatsApp number *</label>
                <input
                  id="co-phone"
                  className="nc-input"
                  value={form.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="nc-error">{errors.phone}</p>}
              </div>
              <div>
                <label className="nc-label" htmlFor="co-city">City *</label>
                <input
                  id="co-city"
                  list="city-list"
                  className="nc-input"
                  value={form.city}
                  onChange={(e) => set("city")(e.target.value)}
                  placeholder="Mumbai"
                />
                <datalist id="city-list">
                  {["Mumbai", "Thane", "Navi Mumbai", "Pune"].map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.city && <p className="nc-error">{errors.city}</p>}
              </div>
              <div><label className="nc-label" htmlFor="co-pincode">PIN code (optional)</label><input id="co-pincode" inputMode="numeric" className="nc-input" value={form.pincode} onChange={(e)=>set("pincode")(e.target.value)} placeholder="400070" />{errors.pincode && <p className="nc-error">{errors.pincode}</p>}</div>
              <div><label className="nc-label" htmlFor="co-state">State</label><input id="co-state" className="nc-input" value={form.state} onChange={(e)=>set("state")(e.target.value)} placeholder="Maharashtra" /></div>
              <div className="sm:col-span-2">
                <label className="nc-label" htmlFor="co-address">Your address *</label>
                <input
                  id="co-address"
                  className="nc-input"
                  value={form.address}
                  onChange={(e) => set("address")(e.target.value)}
                  placeholder="House / Street / Area, landmark"
                />
                {errors.address && <p className="nc-error">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="nc-label" htmlFor="co-notes">Any note for the shop? (optional)</label>
                <textarea
                  id="co-notes"
                  rows={3}
                  className="nc-input"
                  value={form.notes}
                  onChange={(e) => set("notes")(e.target.value)}
                  placeholder="Any questions about this laptop? Preferred time to call…"
                />
              </div>
            </div>
          </section>

          <section className="nc-card nc-card-pad">
            <h2 className="text-[18px] font-extrabold text-ink">Select payment</h2>
            <div className="mt-3 grid gap-2.5" role="radiogroup" aria-label="Choose how to pay">
              <button type="button" role="radio" aria-checked={payChoice === "cod"}
                onClick={() => setPayChoice("cod")}
                className={`flex min-h-[64px] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left ${payChoice === "cod" ? "border-accent bg-[#FFF6E8]" : "border-ink/12 bg-white"}`}>
                <Truck size={24} className="shrink-0 text-accent-dark" />
                <span>
                  <span className="block text-[16px] font-extrabold text-ink">Cash on delivery <span className="ml-1 rounded-full bg-accent px-2 py-0.5 text-[11px] font-extrabold uppercase text-ink">Small advance</span></span>
                  <span className="block text-[13.5px] leading-relaxed text-ink/60">
                    Pay a small advance now, the rest to the courier on delivery.
                    Advance now: {formatPrice(codFee)} · To courier on delivery: {formatPrice(payable)}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-ink/55">
                    The {formatPrice(codFee)} advance is the delivery charge — nothing more.
                    Pay it by UPI to confirm and reserve your laptop; we dispatch it, and you pay the balance to the courier at your door.
                  </span>
                </span>
              </button>
              <button type="button" role="radio" aria-checked={payChoice === "full"}
                onClick={() => setPayChoice("full")}
                className={`flex min-h-[64px] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left ${payChoice === "full" ? "border-accent bg-[#FFF6E8]" : "border-ink/12 bg-white"}`}>
                <Banknote size={24} className="shrink-0 text-accent-dark" />
                <span>
                  <span className="block text-[16px] font-extrabold text-ink">Pay full online <span className="ml-1 rounded-full bg-ink px-2 py-0.5 text-[11px] font-extrabold uppercase text-accent-light">Fastest</span></span>
                  <span className="block text-[13.5px] leading-relaxed text-ink/60">
                    UPI, card or netbanking — and you save the {formatPrice(codFee)} delivery charge.
                    Pay {formatPrice(payable)} in full.
                  </span>
                </span>
              </button>
            </div>
            <a
              href={`https://wa.me/918454804048?text=${encodeURIComponent(waOrderText)}`}
              target="_blank" rel="noreferrer"
              className="nc-btn-outline mt-4 w-full sm:w-auto"
            >
              <MessageCircle size={15} /> Send this order on WhatsApp
            </a>
            <p className="mt-2 text-[13px] text-ink/55">
              Your laptop, chosen RAM/SSD, price and payment choice go with the message.
            </p>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-5">
          <div className="nc-card nc-card-pad">
            <h2 className="text-[18px] font-extrabold text-ink">Order summary</h2>

            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((i) => (
                <li key={i.itemKey} className="flex gap-3">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-ink/8 bg-[#EEF2F7]">
                    <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                    <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center bg-ink px-1 text-[10px] font-bold text-white">
                      {i.qty}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink">{i.name}</p>
                    {i.configLabel && <p className="text-[12px] font-bold text-ink/55">{i.configLabel} · 25-point checked</p>}
                    <p className="mt-0.5 text-[13px] font-semibold text-ink/55">
                      {formatPrice(i.salePrice * i.qty)}
                    </p>
                    <div className="nc-qty mt-2" aria-label={`Quantity for ${i.name}`}>
                      <button type="button" onClick={() => setQty(i.itemKey, i.qty - 1)} aria-label="Decrease quantity"><Minus size={15} /></button>
                      <span className="w-8 text-center text-[14px] font-extrabold">{i.qty}</span>
                      <button type="button" onClick={() => setQty(i.itemKey, i.qty + 1)} aria-label="Increase quantity"><Plus size={15} /></button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-2xl border border-dashed border-accent bg-[#FFF6E8] p-3">
              <label className="text-[13px] font-extrabold text-ink" htmlFor="co-coupon">Coupon code</label>
              <div className="mt-2 flex gap-2">
                <input id="co-coupon" value={coupon} onChange={(e)=>setCoupon(e.target.value.toUpperCase())} placeholder="NOOR1000" className="nc-input flex-1 uppercase" />
                <button type="button" className="h-12 shrink-0 rounded-xl bg-ink px-4 text-[14px] font-bold text-white" onClick={()=>{ if(coupon.trim()==="NOOR1000" && offer.enabled){setCouponApplied(true);pushToast("Coupon applied — you saved ₹1,000 🎉","success");} else {setCouponApplied(false);pushToast("This coupon is not valid right now.","error");} }}>Apply</button>
              </div>
              {couponApplied && <p className="mt-2 rounded-xl bg-[#E7F6EC] px-3 py-2 text-[13.5px] font-extrabold text-[#177245]">Coupon applied — you saved {formatPrice(couponDiscount)} 🎉</p>}
            </div>
            <dl className="mt-4 space-y-2.5 border-t border-ink/8 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/55">Subtotal</dt>
                <dd className="font-bold">{formatPrice(rawSubtotal)}</dd>
              </div>
              {couponApplied && (
                <div className="flex justify-between">
                  <dt className="font-semibold text-[#177245]">Coupon NOOR1000</dt>
                  <dd className="font-bold text-[#177245]">−{formatPrice(couponDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="font-bold text-ink">Total</dt>
                <dd className="font-extrabold">{formatPrice(payable)}</dd>
              </div>
              {payChoice === "cod" && (
                <>
                  <div className="flex justify-between">
                    <dt className="text-ink/55">Advance now (delivery charge)</dt>
                    <dd className="font-bold">{formatPrice(codFee)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink/55">To courier on delivery</dt>
                    <dd className="font-bold">{formatPrice(payable)}</dd>
                  </div>
                </>
              )}
              <div className="flex justify-between border-t border-ink/8 pt-3">
                <dt className="font-extrabold text-ink">Grand total{payChoice === "cod" ? " (incl. ₹890 advance)" : ""}</dt>
                <dd className="text-[20px] font-extrabold text-ink">{formatPrice(total)}</dd>
              </div>
            </dl>

            <button type="submit" disabled={submitting} className="nc-btn-primary mt-5 hidden w-full lg:inline-flex">
              {submitting ? "Sending…" : `Send order · ${formatPrice(total)}`}
            </button>

            <p className="mt-3 text-center text-[13px] leading-relaxed text-ink/55">Payment details are shown on the next screen after you place the order. The shop will also confirm stock and delivery on WhatsApp.</p>
          </div>
        </aside>
      </form>
      </div>
      <div className="fixed inset-x-0 bottom-16 z-[70] border-t border-ink/10 bg-white px-4 py-2.5 lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="shrink-0">
            <p className="text-[12px] font-semibold text-ink/50">Total</p>
            <p className="text-[18px] font-extrabold leading-none text-ink">{formatPrice(total)}</p>
          </div>
          <button type="submit" form="checkout-form" disabled={submitting} className="nc-btn-primary flex-1">
            {submitting ? "Sending…" : "Send order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
