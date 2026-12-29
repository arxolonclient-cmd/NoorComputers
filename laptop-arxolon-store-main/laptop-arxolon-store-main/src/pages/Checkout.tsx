import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { cartSubtotal, useCart } from "../store/cart";
import { placeOrder } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { formatPrice } from "../lib/format";


interface Errors {
  [key: string]: string;
}

export function Checkout() {
  const items = useCart((s) => s.items);
  const clearCart = useCart((s) => s.clear);
  const user = useAuth((s) => s.user);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: "",
    city: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cartSubtotal(items);
  const total = subtotal;

  const set = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = (): boolean => {
    const e: Errors = {};
    if (form.name.trim().length < 3) e.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s-]{9,}$/.test(form.phone.trim()))
      e.phone = "Enter a valid phone number (e.g. +91 98765 43210).";
    if (form.address.trim().length < 10)
      e.address = "Enter your full delivery address.";
    if (!form.city.trim()) e.city = "Enter your city.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!items.length) {
      pushToast("Your cart is empty.", "error");
      navigate("/shop");
      return;
    }
    if (!validate()) {
      pushToast("Please fix the highlighted fields.", "error");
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
      })),
      customer: {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
      },
      paymentMethod: "whatsapp",
      notes: form.notes.trim() || undefined,
    });
    setSubmitting(false);

    if (result.ok) {
      clearCart();
      pushToast(`Order ${result.order.id} placed successfully!`, "success");
      navigate(`/order-success/${result.order.id}`);
    } else {
      pushToast(result.error, "error");
    }
  };

  if (!items.length) {
    return (
      <div className="container-x grid place-items-center py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Nothing to check out</h1>
        <p className="mt-2 text-ink/55">Add some laptops to your cart first.</p>
        <Link to="/shop" className="btn-primary mt-6 px-7 py-3">
          Browse Laptops
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-8 md:py-12">
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
        <Link to="/" className="transition hover:text-accent">Home</Link>
        <span>/</span>
        <Link to="/cart" className="transition hover:text-accent">Cart</Link>
        <span>/</span>
        <span className="text-ink">Checkout</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Order Enquiry</h1>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-success">
          <ShieldCheck size={15} /> Guest checkout — your details are only used
          for this order
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Form */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-ink/8 bg-white p-6">
            <h2 className="font-display text-lg font-bold">1. Contact & Delivery</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="co-name">Full Name *</label>
                <input
                  id="co-name"
                  className="input"
                  value={form.name}
                  onChange={(e) => set("name")(e.target.value)}
                  placeholder="Your full name"
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="co-email">Email *</label>
                <input
                  id="co-email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={(e) => set("email")(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>
              <div>
                <label className="label" htmlFor="co-phone">Phone / WhatsApp *</label>
                <input
                  id="co-phone"
                  className="input"
                  value={form.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="co-city">City *</label>
                <input
                  id="co-city"
                  list="city-list"
                  className="input"
                  value={form.city}
                  onChange={(e) => set("city")(e.target.value)}
                  placeholder="Mumbai"
                />
                <datalist id="city-list">
                  {["Mumbai", "Thane", "Navi Mumbai", "Pune"].map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {errors.city && <p className="field-error">{errors.city}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="co-address">Your Address *</label>
                <input
                  id="co-address"
                  className="input"
                  value={form.address}
                  onChange={(e) => set("address")(e.target.value)}
                  placeholder="House / Street / Area, landmark"
                />
                {errors.address && <p className="field-error">{errors.address}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="co-notes">Order Notes (optional)</label>
                <textarea
                  id="co-notes"
                  rows={3}
                  className="input resize-none"
                  value={form.notes}
                  onChange={(e) => set("notes")(e.target.value)}
                  placeholder="Any questions about this laptop? Preferred time to call…"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/8 bg-white p-6">
            <h2 className="font-display text-lg font-bold">2. Confirm on WhatsApp</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              No online payment needed here. Send this enquiry and the shop will
              confirm stock, delivery and payment with you on WhatsApp
              (+91 84548 04048), or visit us in Kurla, Mumbai.
            </p>
            <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="btn-outline mt-4 px-5 py-2.5 text-sm">
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-2xl border border-ink/8 bg-white p-6">
            <h2 className="font-display text-lg font-bold">Your Order</h2>

            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((i) => (
                <li key={i.productId} className="flex gap-3">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-ink/8 bg-paper">
                    <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                    <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center bg-ink px-1 text-[10px] font-bold text-white">
                      {i.qty}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-clamp-2 text-xs font-bold leading-snug">{i.name}</p>
                    <p className="mt-0.5 text-xs text-ink/50">
                      {formatPrice(i.salePrice * i.qty)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2.5 border-t border-ink/8 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink/55">Subtotal</dt>
                <dd className="font-bold">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/8 pt-3">
                <dt className="font-display text-base font-bold">Total</dt>
                <dd className="font-display text-xl font-bold text-accent">{formatPrice(total)}</dd>
              </div>
            </dl>

            <button type="submit" disabled={submitting} className="btn-primary mt-5 w-full py-3.5">
              {submitting ? "Sending enquiry…" : `Send Enquiry · ${formatPrice(total)}`}
              <ArrowRight size={16} />
            </button>

            <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/45">The shop will confirm stock, delivery and payment on WhatsApp.</p>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default Checkout;
