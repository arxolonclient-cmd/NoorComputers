import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  ChevronRight,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Star,
} from "lucide-react";
import { getSettings, listProducts } from "../api/store";
import { formatPrice } from "../lib/format";
import { matchesUse, priceOf } from "../lib/publicFilters";
import { useRecent } from "../store/wishlist";
import { useUI } from "../store/ui";
import ProductCard from "../components/ProductCard";
import AccessoriesBand from "../components/AccessoriesBand";
import RentalSection from "../components/RentalSection";
import { getOfferInfo } from "../lib/offers";
import { HeroArt, type HeroArtKind } from "../components/HeroArt";
import { configPrices } from "../lib/config";

/**
 * Shopping-first home (sample structure, Noor data, simple words):
 * budget finder → hero → quiz → trust → product rail → find your laptop
 * → popular grid → warranty → why buy → browse links.
 */

const BUDGET_MIN = 15000;

function SectionHead({
  title,
  sub,
  viewAllTo,
}: {
  title: string;
  sub?: string;
  viewAllTo?: string;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-[24px] font-extrabold leading-tight text-ink">{title}</h2>
        {sub && <p className="mt-0.5 text-[14px] text-ink/60">{sub}</p>}
      </div>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="flex shrink-0 items-center gap-0.5 text-[14px] font-bold text-accent-dark"
        >
          View all <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();
  const setQuizOpen = useUI((s) => s.setQuizOpen);
  const recentIds = useRecent((s) => s.ids);
  const products = useMemo(() => listProducts(), []);
  const offer = getOfferInfo();

  /* Budget finder — maximum range is set by Admin in Settings */
  const budgetMax = Math.min(
    300000,
    Math.max(BUDGET_MIN + 5000, getSettings().budgetMax ?? 90000)
  );
  const [budget, setBudget] = useState(() => Math.min(35000, budgetMax));
  const [budgetTouched, setBudgetTouched] = useState(false);
  // Animated budget slider: the line + thumb keep moving smoothly on
  // their own (sweeping up and down) until the visitor touches it.
  useEffect(() => {
    if (budgetTouched) return;
    const lo = Math.min(20000, budgetMax);
    const hi = Math.min(55000, budgetMax);
    if (hi <= lo) return;
    // Interval (not RAF / reduced-motion gated): values, count and thumb
    // keep auto-moving like the sample until the visitor touches it.
    const start = Date.now();
    const tick = () => {
      const t = ((Date.now() - start) / 4000) % 2; // 4s up, 4s down
      const k = t < 1 ? t : 2 - t;
      const eased = k * k * (3 - 2 * k);
      setBudget(Math.round((lo + (hi - lo) * eased) / 500) * 500);
    };
    tick();
    const id = window.setInterval(tick, 90);
    return () => window.clearInterval(id);
  }, [budgetTouched, budgetMax]);
  const inBudget = useMemo(
    () => products.filter((p) => priceOf(p) <= budget).sort((a, b) => priceOf(b) - priceOf(a)),
    [products, budget]
  );

  /* Recently viewed */
  const recent = useMemo(
    () =>
      recentIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [products, recentIds]
  );

  /* Hero carousel — flat illustration slides, sample order/feel, Noor data */
  const codFee = configPrices().codFee;
  const slides = useMemo(() => {
    const byPrice = [...products].sort((a, b) => priceOf(a) - priceOf(b));
    const lowest = byPrice.length ? `${formatPrice(priceOf(byPrice[0]))} + GST` : "";
    const fromFor = (use: string) => { const m = products.filter((p) => matchesUse(p, use)).sort((a,b)=>priceOf(a)-priceOf(b)); return m.length ? `From ${formatPrice(priceOf(m[0]))} + GST` : `From ${lowest}`; };
    type Slide = {
      kind: HeroArtKind; eyebrow: string; head: string; sub: string;
      btn: string; to: string; coupon?: string; from?: string;
    };
    const defs: Slide[] = [
      ...(offer.enabled
        ? [{
            kind: "gift" as HeroArtKind,
            eyebrow: offer.title,
            head: offer.style === 3
              ? `${offer.percent}% OFF on\nselected laptops`
              : `${offer.discountText} off on\nany laptop you choose`,
            sub: offer.condition || "Follow @noorcomputers on Instagram to claim.",
            btn: "Shop now",
            to: "/shop",
            coupon: offer.style === 1 ? "NOOR1000" : undefined,
          }]
        : []),
      { kind: "student", eyebrow: "For students", head: "Study, submit,\nand still have time", sub: "", from: fromFor("student"), btn: "Student laptops", to: "/shop?use=student" },
      { kind: "checks", eyebrow: "Before it reaches you", head: "25 checks on\nevery laptop", sub: "1-year warranty on all hardware parts", from: `From ${lowest}`, btn: "See checked laptops", to: "/shop" },
      { kind: "office", eyebrow: "For office work", head: "Business laptops,\nready for your desk", sub: "", from: fromFor("office"), btn: "Office laptops", to: "/shop?use=office" },
      { kind: "rental", eyebrow: "Corporate rental", head: "Laptops & desktops\non rent", sub: "For corporate companies · Minimum 5 laptops / PCs · Sales, service & rental", from: "From ₹850 + GST", btn: "Corporate rental", to: "/rental" },
      { kind: "cod", eyebrow: "Cash on delivery", head: `Book for ${formatPrice(codFee)}\nPay the rest at home`, sub: "Delivered in 6 to 7 days", from: `From ${lowest}`, btn: "Book your laptop", to: "/shop" },
      { kind: "code", eyebrow: "For code and design", head: "Your work,\nfrom any corner", sub: "", from: fromFor("coding"), btn: "Coding laptops", to: "/shop?use=coding" },
    ];
    return defs;
  }, [products, offer.enabled, offer.title, offer.discountText, offer.style, offer.percent, offer.condition, codFee]);
  const [slide, setSlide] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || slides.length < 2) return;
    const t = window.setInterval(() => setSlide((v) => (v + 1) % slides.length), 3600);
    return () => window.clearInterval(t);
  }, [slides.length]);

  const rail = useMemo(
    () => [...products].sort((a, b) => priceOf(a) - priceOf(b)).slice(0, 10),
    [products]
  );
  const popular = useMemo(
    () =>
      [...products]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || priceOf(a) - priceOf(b))
        .slice(0, 8),
    [products]
  );

  const chips: Array<{ group: string; items: Array<[string, string]> }> = [
    {
      group: "Processor",
      items: ["Core i3", "Core i5", "Core i7", "Core i9", "Ryzen"].map((c) => [
        c,
        `/shop?cpu=${encodeURIComponent(c)}`,
      ]),
    },
    {
      group: "Usage",
      items: [
        ["Student", "/shop?use=student"],
        ["Office", "/shop?use=office"],
        ["Coding", "/shop?use=coding"],
      ],
    },
    {
      group: "Brand",
      items: ["HP", "Dell", "Lenovo", "Apple MacBook"].map((b) => [b, `/shop?brand=${b === "Apple MacBook" ? "Apple" : b}`]),
    },
  ];

  return (
    <div className="bg-[#F6F7FA]">
        {/* 1. Hero carousel — full-bleed blue zone like the sample (no card) */}
        <section
          className="nc-hero relative w-full overflow-hidden text-white"
          aria-label="Featured laptops"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) {
              setSlide((v) =>
                dx < 0 ? (v + 1) % slides.length : (v - 1 + slides.length) % slides.length
              );
            }
            touchX.current = null;
          }}
        >
          <div className="nc-hero-snow" aria-hidden>
            {Array.from({ length: 26 }).map((_, i) => (
              <span
                key={i}
                className="nc-snowflake"
                style={{
                  left: `${(i * 37) % 100}%`,
                  width: 3 + (i % 3),
                  height: 3 + (i % 3),
                  opacity: 0.55,
                  animationDuration: `${5 + (i % 5)}s`,
                  animationDelay: `${(i % 7) * 0.7}s`,
                  ["--nc-snow-drift" as string]: `${(i % 5) - 2}0px`,
                }}
              />
            ))}
          </div>
          <div className="relative mx-auto min-h-[585px] w-full max-w-7xl sm:min-h-[540px] lg:min-h-[560px]">
            {slides.map((s, i) => (
              <div
                key={s.kind + i}
                aria-hidden={i !== slide}
                className={`absolute inset-0 px-5 pb-16 pt-5 transition-opacity duration-700 sm:px-8 sm:pb-20 sm:pt-8 ${
                  i === slide ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <div className="nc-hero-slide h-full">
                  <div className={`nc-hero-slide-text ${i === slide ? "nc-hero-text" : ""}`}>
                    <p className="text-[15px] font-semibold text-white/85 sm:text-[16px]">
                      {s.eyebrow}
                    </p>
                    <p className="mt-1.5 whitespace-pre-line text-[33px] font-extrabold leading-[1.12] sm:text-[46px] sm:leading-[1.08]">
                      {s.head}
                    </p>
                  </div>
                  {/* Illustration (with its laptop) is itself a link, like the sample */}
                  <Link
                    to={s.to}
                    tabIndex={i === slide ? 0 : -1}
                    aria-label={s.btn}
                    className={`nc-hero-slide-art mx-auto block w-full max-w-[345px] sm:max-w-[460px] ${i === slide ? "nc-hero-art" : ""}`}
                  >
                    <HeroArt kind={s.kind} />
                  </Link>
                  <div className={`nc-hero-slide-actions ${i === slide ? "nc-hero-text" : ""}`}>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        to={s.to}
                        tabIndex={i === slide ? 0 : -1}
                        className="inline-flex h-[54px] items-center justify-center rounded-2xl bg-accent px-6 text-[16.5px] font-extrabold text-ink hover:bg-accent-dark"
                      >
                        {s.btn}
                      </Link>
                      {s.from && (
                        <span className="text-[16px] font-medium text-white/90">{s.from}</span>
                      )}
                      {s.coupon && (
                        <span className="nc-coupon-chip inline-flex h-[54px] items-center rounded-2xl px-4 text-[14px] font-extrabold tracking-widest text-accent-light">
                          {s.coupon}
                        </span>
                      )}
                    </div>
                    {s.sub && (
                      <p className="mt-2.5 max-w-[460px] text-[13.5px] leading-relaxed text-white/75">{s.sub}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
                className={`h-2.5 rounded-full transition-all ${i === slide ? "w-8 bg-[#0B2B4A]" : "w-2.5 bg-white/70"}`}
              />
            ))}
          </div>
          <div className="nc-hero-fade" aria-hidden />
        </section>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mt-2 whitespace-nowrap pr-16 text-center text-[15.5px] tracking-tight font-extrabold text-ink sm:pr-0 sm:text-[22px]">Buy Best Premium Second Hand Laptops</h2>
        {/* 2. Budget finder */}
        <section className="mt-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5" aria-label="Budget finder">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[22px] font-extrabold text-ink">What is your budget?</h1>
            <p className="text-[20px] font-extrabold text-accent-dark">
              Up to {formatPrice(budget)}
            </p>
          </div>
          <input
            type="range"
            min={BUDGET_MIN}
            max={budgetMax}
            step={500}
            value={budget}
            onChange={(e) => { setBudgetTouched(true); setBudget(Number(e.target.value)); }}
            onPointerDown={() => setBudgetTouched(true)}
            aria-label="Your budget"
            className={`nc-range mt-4 ${budgetTouched ? "" : "nc-range-animated"}`}
            style={{ "--nc-budget-pct": `${((budget - BUDGET_MIN) / (budgetMax - BUDGET_MIN)) * 100}%` } as CSSProperties}
          />
          <div className="mt-1.5 flex justify-between text-[12px] font-semibold text-ink/50">
            <span>{formatPrice(17500)}</span>
            <span>{formatPrice(budgetMax)}</span>
          </div>

          <p className="mt-2 text-[13px] font-semibold text-ink/55">Budget laptop price before GST hai — 18% GST extra lagega. Today&apos;s lowest prices, while stock lasts. · {inBudget.length} laptops · swipe for more →</p>
          {inBudget.length > 0 ? (
            <div className="no-scrollbar -mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-5 sm:px-5">
              {inBudget.slice(0, 8).map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="w-[132px] shrink-0 rounded-2xl border border-ink/10 bg-white p-2.5"
                >
                  <img src={p.image} alt="" loading="lazy" className="h-[76px] w-full rounded-xl bg-[#EEF2F7] object-contain p-1" />
                  <span className="mt-2 line-clamp-2 min-h-[34px] text-[12.5px] font-bold leading-snug text-ink">
                    {p.name}
                  </span>
                  <span className="mt-1 block text-[15px] font-extrabold text-ink">
                    {formatPrice(priceOf(p))} <span className="text-[11px] text-accent-dark">+ GST</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-[14px] text-ink/60">
              No laptop in this budget. Move the slider a little more.
            </p>
          )}

          <button
            type="button"
            onClick={() => navigate(`/shop?max=${budget}`)}
            className="mt-4 h-[52px] w-full rounded-xl bg-ink text-[16px] font-bold text-white hover:bg-ink-700"
          >
            See {inBudget.length} laptops
          </button>
        </section>

        {/* 3. Continue looking */}
        {recent.length > 0 && (
          <section className="mt-6" aria-label="Continue looking">
            <SectionHead title="Continue looking" />
            <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              {recent.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="w-[150px] shrink-0 rounded-2xl border border-ink/10 bg-white p-2.5"
                >
                  <img src={p.image} alt="" loading="lazy" className="h-[84px] w-full rounded-xl bg-[#EEF2F7] object-contain p-1" />
                  <span className="mt-2 line-clamp-2 min-h-[34px] text-[12.5px] font-bold leading-snug text-ink">
                    {p.name}
                  </span>
                  <span className="mt-1 block text-[15px] font-extrabold text-ink">
                    {formatPrice(priceOf(p))} <span className="text-[11px] text-accent-dark">+ GST</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 4. Quiz */}
        <section className="mt-6 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5" aria-label="Help me choose">
          <h2 className="text-[22px] font-extrabold text-ink">Not sure which laptop?</h2>
          <p className="mt-1 text-[14px] text-ink/60">
            Answer 3 easy questions. We will show good laptops for you.
          </p>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="mt-4 h-[52px] w-full rounded-xl bg-accent text-[16px] font-extrabold text-ink hover:bg-accent-dark"
          >
            Help me choose
          </button>
          <Link to="/shop" className="mt-3 flex h-12 items-center justify-center rounded-xl border-2 border-ink text-[15px] font-bold text-ink">Show all {products.length} models</Link>
        </section>

        {/* 5. Trust strip */}
        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Why trust us">
          {[
            { Icon: BadgeCheck, t: "100% tested & certified", s: "Like-new laptops, 25-point checked · starting ₹12,500" },
            { Icon: ShieldCheck, t: "1-year warranty", s: "1-year warranty on all hardware parts" },
            { Icon: MapPin, t: "Free pick and drop", s: "Free pick and drop if it needs repair" },
            { Icon: MessageCircle, t: "Cash on delivery", s: "Cash on delivery across India" },
          ].map(({ Icon, t, s }) => (
            <div key={t} className="rounded-2xl border border-ink/10 bg-white p-4">
              <Icon size={24} className="text-accent-dark" />
              <p className="mt-2 text-[15px] font-bold text-ink">{t}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-ink/60">{s}</p>
            </div>
          ))}
        </section>

        <div className="mt-8"><AccessoriesBand /></div>
        {/* 6. Product rail (no fake sale/countdown) */}
        <section className="mt-8" aria-label="Good laptops, good prices">
          <SectionHead title="Good laptops, good prices" sub="Swipe to see more laptops" viewAllTo="/shop" />
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            {rail.map((p) => (
              <div key={p.id} className="w-[196px] shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
            <Link
              to="/shop"
              className="flex w-[150px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-ink/10 bg-white text-[15px] font-bold text-ink"
            >
              More laptops <ChevronRight size={22} className="text-accent-dark" />
            </Link>
          </div>
        </section>

        {/* 7. Find your laptop */}
        <section className="mt-8 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5" aria-label="Find your laptop">
          <h2 className="text-[24px] font-extrabold text-ink">Find your laptop</h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
            {[
              ["Under ₹25,000", "/shop?max=25000"],
              ["₹25,000 – ₹35,000", "/shop?min=25000&max=35000"],
              ["Above ₹35,000", "/shop?min=35000"],
            ].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="flex h-[68px] items-center justify-between rounded-2xl bg-[#EEF2F7] px-4 text-[16px] font-bold text-ink hover:bg-[#E2EAF4]"
              >
                {label} <ChevronRight size={20} className="text-accent-dark" />
              </Link>
            ))}
          </div>
          {chips.map(({ group, items }) => (
            <div key={group} className="mt-4">
              <p className="text-[13px] font-bold uppercase tracking-wide text-ink/50">{group}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {items.map(([label, to]) => (
                  <Link
                    key={label}
                    to={to}
                    className="flex h-11 items-center rounded-full border border-ink/15 bg-white px-4 text-[14px] font-semibold text-ink hover:border-accent"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link
            to="/shop"
            className="mt-5 flex h-[52px] items-center justify-center rounded-xl border-2 border-ink text-[15px] font-bold text-ink hover:bg-ink hover:text-white"
          >
            Show all {products.length} models
          </Link>
        </section>

        {/* 8. Popular right now */}
        <section className="mt-8" aria-label="Popular right now">
          <SectionHead title="Popular right now" viewAllTo="/shop" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* 9. Warranty explainer */}
        <section className="mt-8 rounded-2xl bg-ink p-5 text-white sm:p-7" aria-label="Warranty and support">
          <p className="text-[12px] font-bold uppercase tracking-widest text-accent-light">
            Warranty &amp; support
          </p>
          <h2 className="mt-2 text-[26px] font-extrabold leading-tight">
            1 year full warranty
          </h2>
          <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-white/75">
            All hardware parts, from the day it is delivered. Support, pickup, repair and return delivery are free during the warranty.
          </p>
          <p className="mt-4 text-[14.5px] font-semibold text-white/85">
            Something goes wrong? This is exactly what we do — in this order, and every step is free:
          </p>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Tell us the problem", "Call or WhatsApp us. We listen first, in simple words."],
              ["We check it with you", "On call or at our Kurla shop, we find the exact problem."],
              ["We repair the fault", "Testing-guarantee problems are fixed by the shop."],
              ["Still not right?", "We repair again or discuss the next step with you."],
              ["You keep using it", "Take your laptop back, checked and ready to use."],
            ].map(([step, desc], i) => (
              <li key={step} className="rounded-2xl bg-white/8 p-4">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[15px] font-extrabold text-ink">
                  {i + 1}
                </span>
                <p className="mt-2.5 text-[14.5px] font-bold leading-snug">{step}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/65">{desc}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-2xl bg-white/8 p-4">
            <p className="text-[13px] font-extrabold uppercase tracking-widest text-accent-light">
              Not covered
            </p>
            <ul className="mt-2 grid gap-1.5 text-[13.5px] text-white/75 sm:grid-cols-2">
              <li>• Physical damage — drops, dents, cracked screen or body</li>
              <li>• Liquid damage</li>
              <li>• Damage from repair carried out somewhere else</li>
              <li>• Gradual loss of battery backup with use</li>
            </ul>
          </div>
          <Link
            to="/warranty"
            className="mt-5 inline-flex h-12 items-center rounded-xl bg-white px-5 text-[15px] font-bold text-ink"
          >
            Read the full warranty policy →
          </Link>
        </section>

        <RentalSection />
        {/* 10. Why buy from Noor */}
        <section className="mt-8" aria-label="Why buy from Noor Computers">
          <SectionHead title="Why a used laptop from us is not a gamble" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["25-point check", "Every laptop passes 25 checks — screen, keyboard, ports, battery — before it is sold."],
              ["Honest prices", "Har laptop price par 18% GST extra saaf likha hai — total with GST bhi dikhta hai."],
              ["See it on video call", "Ask on WhatsApp and we show you the exact laptop live before you buy."],
              ["Book for ₹890", "Cash on delivery: only ₹890 delivery charge in advance, laptop price + 18% GST at home. Or pay in full."],
              ["Warranty support", "30-day testing guarantee, explained in simple words."],
              ["Trusted by 10,000+ in Mumbai", "Sales · AMC · Rentals · Services — Dell, HP, Lenovo & Apple MacBook, with free accessories & gifts. Rated 4.9★ on Google."],
            ].map(([t, s]) => (
              <div key={t} className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="flex items-center gap-2 text-[16px] font-bold text-ink">
                  <Star size={16} className="fill-amber-400 text-amber-400" /> {t}
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink/65">{s}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 10b. Questions people ask */}
        <section className="nc-rise mt-8 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5" aria-label="Frequently asked questions">
          <SectionHead title="Frequently Asked Questions" />
          <div className="divide-y divide-ink/8">
            {[
              ["What does \u201cpreowned\u201d mean here?", "Every laptop had a previous owner and passes a 25-point check at our Kurla shop before it is listed for sale."],
              ["Is there a warranty?", "Yes — a 1-year full warranty on all hardware parts, from the day it is delivered. Physical damage, liquid damage, outside repair and gradual battery loss are not covered."],
              ...(offer.enabled ? [[`How do I get the ${offer.title} offer?`, offer.condition || `Ask us on WhatsApp: +91 84548 04048.`]] : []),
              ...(offer.accessoriesEnabled ? [["Do I really get free accessories?", `Yes — ${offer.accessories.map((a) => a.name.toLowerCase()).join(", ")} come free with every laptop.`]] : []),
              ["Do you deliver outside Mumbai?", "Yes, we ship anywhere in India in 6 to 7 days. Delivery is free on full payment; on cash on delivery the ₹890 delivery charge is paid in advance."],
              ["I paid by UPI — why does the site not show it?", "UPI apps cannot tell a website a payment went through, so we check it by hand. Send the payment screenshot on WhatsApp and we confirm your order during shop hours."],
              ["How do I order?", "Tap Buy now and send your name and phone number. We confirm stock, delivery and payment with you on WhatsApp: +91 84548 04048."],
              ["Is GST included in the price?", "No. Laptop prices are before GST. 18% GST is extra, and the total with GST is shown on every laptop, in cart and at checkout."],
              ["How does cash on delivery work?", "Book for ₹890: only the ₹890 delivery charge is paid in advance, and the laptop price + 18% GST is paid at home on delivery. You can also choose full payment at checkout."],
              ["Can I see the laptop before paying?", "Yes. Ask for a WhatsApp video call and we show you the exact laptop live — screen, keyboard, ports and battery — or visit our Kurla shop."],
              ["Where is the shop?", "UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri Marg, Kurla West, Mumbai. Rated 4.9 on Google from 91 reviews."],
            ].map(([q, a]) => (
              <details key={q} className="nc-faq group py-1">
                <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-3 text-[15.5px] font-bold text-ink">
                  {q}
                  <ChevronRight size={18} className="nc-faq-chevron shrink-0 text-accent-dark" />
                </summary>
                <p className="pb-4 text-[14.5px] leading-relaxed text-ink/65">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-ink p-5 text-white sm:p-7" aria-label="Contact">
          <h2 className="text-[24px] font-extrabold">Contact</h2>
          <p className="mt-2 text-[15px] text-white/80">+91 84548 04048 · WhatsApp us · @noorcomputers on Instagram</p>
          <p className="mt-1 text-[14px] text-white/65">UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri Marg, Kurla West, Mumbai 400070</p>
          <p className="mt-1 text-[14px] font-semibold text-accent-light">Open 11:00 am – 9:00 pm</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-xl bg-accent px-5 font-extrabold text-ink">WhatsApp us</a>
            <Link to="/contact" className="inline-flex h-12 items-center rounded-xl bg-white px-5 font-bold text-ink">Contact page</Link>
            <Link to="/rental" className="inline-flex h-12 items-center rounded-xl border border-white/30 px-5 font-bold text-white">Laptop &amp; PC rental</Link>
          </div>
        </section>
        {/* 11. Browse more */}
        <section className="mb-10 mt-8" aria-label="Browse more laptops">
          <SectionHead title="Browse more laptops" />
          <div className="flex flex-wrap gap-2">
            {[
              ["HP laptops", "/shop?brand=HP"],
              ["Dell laptops", "/shop?brand=Dell"],
              ["Apple MacBook", "/shop?brand=Apple"],
              ["Lenovo laptops", "/shop?brand=Lenovo"],
              ["Under ₹25,000", "/shop?max=25000"],
              ["Under ₹35,000", "/shop?max=35000"],
              ["Core i5 laptops", "/shop?cpu=Core%20i5"],
              ["Core i7 laptops", "/shop?cpu=Core%20i7"],
              ["16GB RAM laptops", "/shop?ram=16GB%20RAM"],
              ["Student laptops", "/shop?use=student"],
              ["Office laptops", "/shop?use=office"],
              ["Coding laptops", "/shop?use=coding"],
              ["All laptops", "/shop"],
            ].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="flex h-11 items-center rounded-full border border-ink/15 bg-white px-4 text-[14px] font-semibold text-ink hover:border-accent"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
