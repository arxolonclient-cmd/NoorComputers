import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, PackageSearch, Scale, X } from "lucide-react";
import { useUI } from "../store/ui";
import { useCompare } from "../store/wishlist";
import { getOrder, listOrders, listProducts } from "../api/store";
import { formatPrice, salePriceOf } from "../lib/format";
import ProductCard from "./ProductCard";

function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-ink/50" />
      <div className="nc-sheet absolute inset-x-0 bottom-0 mx-auto max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white px-4 pb-8 pt-2 shadow-2xl">
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-ink/15" />
        <div className="flex items-center justify-between py-1">
          <p className="text-[18px] font-bold text-ink">{title}</p>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-[#EEF2F7] text-ink"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** Track order sheet — uses the existing order data/behaviour. */
export function TrackSheet() {
  const open = useUI((s) => s.trackOpen);
  const setOpen = useUI((s) => s.setTrackOpen);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<string | null>(null);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = value.trim().toLowerCase();
    if (!q) return;
    const byId = getOrder(value.trim());
    const order =
      byId ??
      listOrders().find(
        (o) =>
          o.id.toLowerCase() === q ||
          o.customer.phone.replace(/\D/g, "").endsWith(q.replace(/\D/g, "")) ||
          o.customer.email.toLowerCase() === q
      );
    setResult(
      order
        ? `Order ${order.id}: ${order.status}. Total ${formatPrice(order.total)}.`
        : "We could not find this order. Please check the order number, or call us on +91 84548 04048."
    );
  };

  return (
    <Sheet title="Track your order" onClose={() => setOpen(false)}>
      <p className="text-[14px] text-ink/60">
        Type your order number or phone number.
      </p>
      <form onSubmit={submit} className="mt-4">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Order number or phone number"
          aria-label="Order number or phone number"
          className="h-[52px] w-full rounded-xl border border-ink/15 px-4 text-[15px] outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="mt-3 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-accent text-[16px] font-bold text-white hover:bg-accent-dark"
        >
          <PackageSearch size={19} /> Track order
        </button>
      </form>
      {result && (
        <p className="mt-4 rounded-xl bg-[#EEF2F7] px-4 py-3 text-[14px] font-semibold text-ink">
          {result}
        </p>
      )}
      <Link
        to="/orders"
        onClick={() => setOpen(false)}
        className="mt-4 block text-center text-[14px] font-bold text-ink underline"
      >
        See your orders
      </Link>
    </Sheet>
  );
}

const QUIZ = [
  {
    q: "What will you use the laptop for?",
    options: ["Study", "Office work", "Coding", "Daily use"],
  },
  {
    q: "What is your budget?",
    options: ["Under ₹25,000", "₹25,000 – ₹35,000", "₹35,000 – ₹50,000", "Above ₹50,000"],
  },
  {
    q: "Which brand do you like?",
    options: ["HP", "Dell", "Lenovo", "Any brand"],
  },
];

/** "Help me choose" quiz sheet with matched laptops. */
export function QuizSheet() {
  const open = useUI((s) => s.quizOpen);
  const setOpen = useUI((s) => s.setQuizOpen);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const matches = useMemo(() => {
    if (answers.length < QUIZ.length) return [];
    const [, budget, brand] = answers;
    const ranges: Record<string, [number, number]> = {
      "Under ₹25,000": [0, 25000],
      "₹25,000 – ₹35,000": [25000, 35000],
      "₹35,000 – ₹50,000": [35000, 50000],
      "Above ₹50,000": [50000, Infinity],
    };
    const [lo, hi] = ranges[budget] ?? [0, Infinity];
    let items = listProducts().filter((p) => {
      const price = salePriceOf(p.price, p.discount);
      return price >= lo && price < hi && (brand === "Any brand" || p.brand === brand);
    });
    if (items.length === 0) {
      items = listProducts().filter((p) => {
        const price = salePriceOf(p.price, p.discount);
        return price >= lo && price < hi;
      });
    }
    return items.slice(0, 4);
  }, [answers]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    setStep(0);
    setAnswers([]);
  };

  const pick = (option: string) => {
    const next = [...answers.slice(0, step), option];
    setAnswers(next);
    setStep(step + 1);
  };

  return (
    <Sheet title="Help me choose" onClose={close}>
      {step < QUIZ.length ? (
        <>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#EEF2F7]" aria-hidden>
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${((step + 1) / QUIZ.length) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-[13px] font-semibold text-ink/50">
            Question {step + 1} of {QUIZ.length}
          </p>
          <p className="mt-3 text-[19px] font-bold text-ink">{QUIZ[step].q}</p>
          <div className="mt-4 grid gap-2.5">
            {QUIZ[step].options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => pick(option)}
                className="h-[60px] rounded-xl border-2 border-ink/12 bg-white text-left text-[16px] font-bold text-ink hover:border-accent"
              >
                <span className="px-4">{option}</span>
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="mt-4 flex items-center gap-1.5 text-[14px] font-bold text-ink/70"
            >
              <ArrowLeft size={16} /> Back
            </button>
          )}
        </>
      ) : (
        <>
          <p className="mt-1 text-[17px] font-bold text-ink">Good laptops for you</p>
          <p className="mt-1 text-[14px] text-ink/60">
            Tap Buy now on any laptop, or see all laptops.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {matches.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Link
            to="/shop"
            onClick={close}
            className="mt-5 flex h-[52px] items-center justify-center rounded-xl bg-ink text-[15px] font-bold text-white"
          >
            See all laptops
          </Link>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setAnswers([]);
            }}
            className="mt-3 flex items-center gap-1.5 text-[14px] font-bold text-ink/70"
          >
            <ArrowLeft size={16} /> Start again
          </button>
        </>
      )}
    </Sheet>
  );
}

/**
 * Floating compare bar when 2+ laptops are selected.
 * Shopping pages only (home, laptops/category listing, product detail,
 * wishlist) so it never covers About/FAQ/Warranty/Contact/Policies/
 * Terms/Profile/auth/cart/checkout/orders/not-found content.
 * Hiding it never clears the compare selection.
 */
export function CompareBar() {
  const ids = useCompare((s) => s.ids);
  const clear = useCompare((s) => s.clear);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const showOnShoppingPage =
    pathname === "/" ||
    pathname === "/shop" ||
    pathname === "/wishlist" ||
    pathname.startsWith("/product/");
  if (ids.length < 2 || !showOnShoppingPage) return null;
  // On product detail the tray leaves the right column free so the
  // WhatsApp float sits beside it, clear of the sticky Buy now bar.
  const placement = pathname.startsWith("/product/")
    ? "left-4 right-[76px] bottom-[148px]"
    : "inset-x-4 bottom-[148px] mx-auto";
  return (
    <div className={`fixed ${placement} z-[75] flex max-w-md items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-2xl md:bottom-6`}>
      <Scale size={20} className="shrink-0" />
      <p className="flex-1 text-[14px] font-bold">{ids.length} laptops to compare</p>
      <button
        type="button"
        onClick={clear}
        className="text-[13px] font-semibold text-white/70 underline"
      >
        Clear
      </button>
      <button
        type="button"
        onClick={() => navigate("/compare")}
        className="h-11 rounded-xl bg-accent px-4 text-[14px] font-bold text-ink hover:bg-accent-dark"
      >
        Compare now
      </button>
    </div>
  );
}
