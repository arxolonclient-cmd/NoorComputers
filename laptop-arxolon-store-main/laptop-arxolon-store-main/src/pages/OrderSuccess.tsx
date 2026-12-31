import { Link, useParams } from "react-router-dom";
import { CheckCircle2, ChevronLeft, Mail, MapPin, Package, Phone } from "lucide-react";
import { getOrder, getSettings } from "../api/store";
import { formatDateTime, formatPrice } from "../lib/format";
import type { PaymentMethod } from "../types";

const PAYMENT_LABEL: Record<PaymentMethod, string> = {
  whatsapp: "Confirm on WhatsApp",
  cod: "Cash on delivery",
  full: "Full payment",
};

export function OrderSuccess() {
  const { id } = useParams();
  const order = id ? getOrder(id) : undefined;
  const settings = getSettings();

  if (!order) {
    return (
      <div className="nc-page">
        <div className="nc-wrap nc-wrap-narrow">
          <div className="nc-card nc-empty">
            <span className="nc-empty-icon">
              <Package size={30} />
            </span>
            <h1 className="mt-4 text-[20px] font-extrabold text-ink">Order not found</h1>
            <p className="mt-1 text-[14.5px] text-ink/55">
              We could not find this order on this phone or computer.
            </p>
            <Link to="/orders" className="nc-btn-primary mt-5 w-full max-w-[320px]">
              See your orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-narrow">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>

        <section className="nc-card mt-4 p-6 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#EEF2F7] text-ink">
            <CheckCircle2 size={34} />
          </span>
          <h1 className="nc-title mt-4">Order sent</h1>
          <p className="nc-sub mx-auto max-w-md">
            Thank you, {order.customer.name.split(" ")[0]}. The shop will confirm
            stock, delivery and payment on WhatsApp.
          </p>
          <p className="mx-auto mt-4 w-fit rounded-full bg-[#EEF2F7] px-5 py-2 text-[16px] font-extrabold text-ink">
            {order.id}
          </p>
          <p className="mt-2 text-[13px] text-ink/50">Placed on {formatDateTime(order.createdAt)}</p>
          <p className="mx-auto mt-4 w-fit rounded-full bg-[#fff4e0] px-4 py-2 text-[13.5px] font-extrabold text-[#8a4b00]">
            Status: {order.status}
          </p>
          <a className="mx-auto mt-4 flex h-[52px] w-full max-w-[360px] items-center justify-center rounded-xl bg-[#25D366] text-[15px] font-extrabold text-white" target="_blank" rel="noreferrer" href={`https://wa.me/918454804048?text=${encodeURIComponent(`Hello Noor Computers, my order ${order.id} is placed. I am sending my payment screenshot here.`)}`}>Send payment screenshot on WhatsApp</a>
        </section>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <section className="nc-card nc-card-pad">
            <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-ink">
              <Package size={18} /> Your laptops
            </h2>
            <ul className="mt-4 grid gap-3">
              {order.items.map((i) => (
                <li key={i.productId + (i.configLabel ?? "")} className="flex items-center gap-3">
                  <img
                    src={i.image}
                    alt={i.name}
                    className="h-14 w-14 shrink-0 rounded-xl border border-ink/8 bg-[#EEF2F7] object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-bold leading-snug text-ink">{i.name}</p>
                    {i.configLabel && <p className="text-[12.5px] font-bold text-ink/60">{i.configLabel}</p>}
                    <p className="mt-0.5 text-[13px] text-ink/55">
                      {i.qty} × {formatPrice(i.salePrice)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-5 grid gap-2 border-t border-ink/8 pt-4 text-[14.5px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Payment</dt>
                <dd className="text-right font-bold text-ink">{PAYMENT_LABEL[order.paymentMethod]}</dd>
              </div>
              {!!order.discount && (<div className="flex justify-between gap-3"><dt className="text-ink/55">Coupon discount</dt><dd className="font-bold text-ink">−{formatPrice(order.discount)}</dd></div>)}
              {typeof order.gstAmount === "number" && (<><div className="flex justify-between gap-3"><dt className="text-ink/55">Laptops before GST</dt><dd className="font-bold text-ink">{formatPrice(order.subtotal - (order.discount ?? 0))}</dd></div><div className="flex justify-between gap-3"><dt className="text-ink/55">GST 18% extra</dt><dd className="font-bold text-ink">{formatPrice(order.gstAmount)}</dd></div></>)}
              {order.paymentMethod === "cod" && (
                <>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink/55">Advance to pay now</dt>
                    <dd className="font-bold text-ink">{formatPrice(order.advanceDue ?? order.deliveryFee)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink/55">Pay at home (laptop + GST)</dt>
                    <dd className="font-bold text-ink">{formatPrice(order.balanceDue ?? order.subtotal)}</dd>
                  </div>
                </>
              )}
              <div className="flex justify-between gap-3">
                <dt className="font-extrabold text-ink">Total</dt>
                <dd className="text-[19px] font-extrabold text-ink">{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </section>

          <section className="nc-card nc-card-pad">
            <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-ink">
              <MapPin size={18} /> Your details
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink">
              {order.customer.name}
              <br />
              {order.customer.address}, {order.customer.city}
            </p>
            <p className="mt-3 flex items-center gap-2 text-[14.5px] text-ink/65">
              <Phone size={15} /> {order.customer.phone}
            </p>
            <p className="mt-2 flex items-center gap-2 break-all text-[14.5px] text-ink/65">
              <Mail size={15} className="shrink-0" /> {order.customer.email}
            </p>
            <div className="mt-5 rounded-xl bg-[#EEF2F7] p-4 text-[14px] leading-relaxed text-ink/70">
              Keep your order number safe. You can track this order from Your orders.
            </div>
          </section>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link to="/orders" className="nc-btn-primary w-full">
            Track this order
          </Link>
          <Link to="/shop" className="nc-btn-outline w-full">
            See laptops
          </Link>
        </div>
        <p className="mt-5 text-center text-[13.5px] text-ink/55">
          Need help? Call {settings.phone} or message us on WhatsApp.
        </p>
      </div>
    </div>
  );
}

export default OrderSuccess;
