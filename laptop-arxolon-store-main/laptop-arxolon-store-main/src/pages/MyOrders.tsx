import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ClipboardList, Loader2, Mail, Search } from "lucide-react";
import { listOrdersByEmail } from "../api/store";
import { useAuth } from "../store/auth";
import { formatPrice, formatDate, cx } from "../lib/format";
import type { Order, OrderStatus } from "../types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-[#fff4e0] text-[#8a4b00]",
  Confirmed: "bg-[#EEF2F7] text-ink",
  Packed: "bg-[#EEF2F7] text-ink",
  Shipped: "bg-[#EEF2F7] text-ink",
  Delivered: "bg-ink text-white",
  Cancelled: "bg-[#fff1f0] text-[#b42318]",
};

const STEPS: OrderStatus[] = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered"];

function StatusTimeline({ status }: { status: OrderStatus }) {
  if (status === "Cancelled") {
    return (
      <p className="rounded-xl bg-[#fff1f0] px-4 py-3 text-[14px] font-bold text-[#b42318]">
        This order was cancelled.
      </p>
    );
  }
  const currentIdx = STEPS.indexOf(status);
  return (
    <ol className="flex items-center gap-1">
      {STEPS.map((step, i) => (
        <li key={step} className="flex flex-1 items-center gap-1">
          <span
            className={cx(
              "grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold",
              i <= currentIdx ? "bg-accent text-ink" : "bg-[#EEF2F7] text-ink/40"
            )}
          >
            {i < currentIdx ? "✓" : i + 1}
          </span>
          {i < STEPS.length - 1 && (
            <span
              className={cx(
                "h-0.5 flex-1 rounded",
                i < currentIdx ? "bg-accent" : "bg-[#EEF2F7]"
              )}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <article className="nc-card nc-card-pad">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[16px] font-extrabold text-ink">{order.id}</p>
          <p className="mt-0.5 text-[13px] text-ink/50">Placed {formatDate(order.createdAt)}</p>
        </div>
        <span className={cx("rounded-full px-3 py-1.5 text-[12.5px] font-extrabold", STATUS_STYLES[order.status])}>
          {order.status}
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-[#EEF2F7] p-4">
        <StatusTimeline status={order.status} />
        <div className="mt-3 flex justify-between text-[11px] font-semibold text-ink/45">
          <span>Ordered</span>
          <span className="hidden sm:inline">Confirmed</span>
          <span className="hidden sm:inline">Packed</span>
          <span>Shipped</span>
          <span>Delivered</span>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {order.items.map((i) => (
          <li key={i.productId} className="flex items-center gap-3">
            <img
              src={i.image}
              alt={i.name}
              className="h-12 w-12 rounded-xl border border-ink/8 bg-[#EEF2F7] object-contain p-1"
            />
            <p className="min-w-0 flex-1 line-clamp-2 text-[14px] font-bold text-ink">
              {i.name}
            </p>
            <span className="text-sm text-ink/50">×{i.qty}</span>
            <span className="w-24 text-right text-sm font-bold">
              {i.configLabel && <span className="block text-[12px] font-bold text-ink/55">{i.configLabel} · 25-point checked</span>}{formatPrice(i.salePrice * i.qty)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-4">
        <div className="text-xs text-ink/55">
          <p>
            Deliver to: <strong>{order.customer.city}</strong> ·{" "}
            {order.customer.phone}
          </p>
          <p>Payment: <strong className="uppercase">{order.paymentMethod}</strong></p>
        </div>
        <p className="text-[17px] font-extrabold text-ink">Total{typeof order.gstAmount==="number"?" (incl. GST)":""}: {formatPrice(order.total)}</p>
      </div>
    </article>
  );
}

export function MyOrders() {
  const user = useAuth((s) => s.user);
  const [email, setEmail] = useState(user?.email ?? "");
  const [orders, setOrders] = useState<Order[] | null>(
    user ? listOrdersByEmail(user.email) : null
  );
  const [loading, setLoading] = useState(false);

  const searchOrders = (value?: string) => {
    const target = (value ?? email).trim();
    if (!target) return;
    setLoading(true);
    setTimeout(() => {
      setOrders(listOrdersByEmail(target));
      setLoading(false);
    }, 350);
  };

  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-mid">
      <Link to="/" className="nc-breadcrumb"><ChevronLeft size={16} /> Home</Link>
      <h1 className="nc-title mt-3">Your orders</h1>
      <p className="nc-sub">Type the email you used at checkout. You can see your orders without an account.</p>

      <div className="nc-card nc-card-pad mt-5">
      <label className="nc-label" htmlFor="orders-email">Your email</label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Mail
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            id="orders-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchOrders()}
            placeholder="your@email.com"
            className="nc-input pl-11"
          />
        </div>
        <button
          onClick={() => searchOrders()}
          disabled={loading}
          className="nc-btn-primary shrink-0"
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Search size={16} />
          )}
          Find orders
        </button>
      </div>
      </div>

      {orders === null && (
        <div className="nc-card nc-empty mt-6">
          <span className="nc-empty-icon"><ClipboardList size={30} /></span>
          <h2 className="mt-4 text-[18px] font-extrabold text-ink">No orders to show yet</h2>
          <p className="mt-1 max-w-sm text-[14.5px] text-ink/55">Type your email above, or see our laptops.</p>
          <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">Browse laptops</Link>
        </div>
      )}
      {orders && (
        <div className="mt-6">
          {orders.length === 0 ? (
            <div className="nc-card nc-empty">
              <span className="nc-empty-icon">
                <ClipboardList size={30} />
              </span>
              <h2 className="mt-4 text-[18px] font-extrabold text-ink">
                No orders found
              </h2>
              <p className="mt-1 max-w-sm text-[14.5px] text-ink/55">
                We couldn't find any orders for that email. Try another email or
                start shopping.
              </p>
              <Link to="/shop" className="nc-btn-primary mt-5 w-full max-w-[320px]">
                Browse laptops
              </Link>
            </div>
          ) : (
            <>
              <p className="mb-4 text-[14px] font-semibold text-ink/55">
                {orders.length} order{orders.length > 1 ? "s" : ""} found for{" "}
                <strong className="text-ink">{orders[0].customer.email}</strong>
              </p>
              <div className="grid gap-4">
                {orders.map((o) => (
                  <OrderCard key={o.id} order={o} />
                ))}
              </div>
            </>
          )}
        </div>
      )}
      </div>
    </div>
  );
}

export default MyOrders;
