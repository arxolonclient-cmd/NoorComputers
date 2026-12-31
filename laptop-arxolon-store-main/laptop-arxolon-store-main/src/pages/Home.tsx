import { useEffect, useMemo, useRef, useState } from "react";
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
import { getOfferInfo, INSTAGRAM_URL } from "../lib/offers";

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

  /* Hero carousel — Noor laptops only */
  const slides = useMemo(() => {
    const byPrice = [...products].sort((a, b) => priceOf(a) - priceOf(b));
    const pick = (list: typeof products) => list[0];
    const defs = [
      ...(offer.enabled
        ? [{
            eyebrow: offer.title,
            head:
              offer.style === 3
                ? offer.percent + "% OFF on\nselected laptops"
                : offer.style === 2
                  ? offer.headline.replace(" ", "\n")
                  : offer.discountText + " off on\nany laptop you choose",
            btn: offer.style === 1 ? "Follow on Instagram" : "See laptops",
            to: offer.style === 1 ? INSTAGRAM_URL : "/shop",
            p: pick([...products].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))),
          }]
        : []),
      { eyebrow: "Noor Computers · Kurla, Mumbai", head: "Good laptops.\nHonest prices.", btn: "Shop now", to: "/shop", p: pick([...products].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))) },
      { eyebrow: "For students", head: "Study laptops\nfrom " + formatPrice(priceOf(byPrice[0])), btn: "Student laptops", to: "/shop?use=student", p: pick(products.filter((x) => matchesUse(x, "student"))) },
      { eyebrow: "For office work", head: "Fast office\nlaptops", btn: "Office laptops", to: "/shop?use=office", p: pick(products.filter((x) => matchesUse(x, "office"))) },
      { eyebrow: "For coding", head: "Strong laptops\nfor coding", btn: "See laptops", to: "/shop?use=coding", p: pick(products.filter((x) => matchesUse(x, "coding"))) },
      { eyebrow: "Not sure?", head: "We will help\nyou choose", btn: "Choose a laptop", to: "/shop", p: byPrice[byPrice.length - 1] },
    ];
    return defs.filter((d) => d.p);
  }, [products, offer.enabled, offer.title, offer.discountText, offer.style, offer.percent, offer.headline]);
  const [slide, setSlide] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || slides.length < 2) return;
    const t = window.setInterval(() => setSlide((v) => (v + 1) % slides.length), 4500);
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
      items: ["HP", "Dell", "Lenovo"].map((b) => [b, `/shop?brand=${b}`]),
    },
  ];

  return (
    <div className="bg-[#F6F7FA]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Hero carousel (sample order: offer slide first) */}
        <section
          className="relative mt-4 overflow-hidden rounded-2xl bg-ink text-white"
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
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {slides.map((s, i) => (
              <div key={i} className="w-full shrink-0 px-5 pb-12 pt-6 sm:px-8 sm:py-10">
                <div className="grid items-center gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-widest text-accent-light">
                      {s.eyebrow}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[32px] font-extrabold leading-[1.1] sm:text-[42px]">
                      {s.head}
                    </p>
                    <p className="mt-3 line-clamp-1 text-[14px] text-white/75">{s.p.name}</p>
                    <p className="text-[20px] font-extrabold">{formatPrice(priceOf(s.p))}</p>
                    {s.to.startsWith("http") ? (
                      <a
                        href={s.to}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex h-[52px] min-w-[170px] items-center justify-center rounded-xl bg-accent px-6 text-[16px] font-bold text-white hover:bg-accent-dark"
                      >
                        {s.btn}
                      </a>
                    ) : (
                      <Link
                        to={s.to}
                        className="mt-4 inline-flex h-[52px] min-w-[170px] items-center justify-center rounded-xl bg-accent px-6 text-[16px] font-bold text-white hover:bg-accent-dark"
                      >
                        {s.btn}
                      </Link>
                    )}
                  </div>
                  <Link to={`/product/${s.p.id}`} aria-label={`See ${s.p.name}`} className="order-first sm:order-none">
                    <img
                      src={s.p.image}
                      alt={s.p.name}
                      className="mx-auto h-[190px] w-full max-w-[420px] rounded-2xl bg-white object-contain p-3 sm:h-[260px]"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
                className={`h-2 rounded-full transition-all ${i === slide ? "w-6 bg-accent" : "w-2 bg-white/40"}`}
              />
            ))}
          </div>
        </section>

        {/* 2. Budget finder */}
        <section className="mt-4 rounded-2xl border border-ink/10 bg-white p-4 sm:p-5" aria-label="Budget finder">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[22px] font-extrabold text-ink">What is your budget?</h1>
            <p className="text-[20px] font-extrabold text-accent-dark">{formatPrice(budget)}</p>
          </div>
          <input
            type="range"
            min={BUDGET_MIN}
            max={budgetMax}
            step={1000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            aria-label="Your budget"
            className="nc-range mt-4"
          />
          <div className="mt-1.5 flex justify-between text-[12px] font-semibold text-ink/50">
            <span>{formatPrice(BUDGET_MIN)}</span>
            <span>{formatPrice(budgetMax)}</span>
          </div>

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
                    {formatPrice(priceOf(p))}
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
                    {formatPrice(priceOf(p))}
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
            className="mt-4 h-[52px] w-full rounded-xl bg-accent text-[16px] font-bold text-white hover:bg-accent-dark"
          >
            Help me choose
          </button>
        </section>

        {/* 5. Trust strip */}
        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Why trust us">
          {[
            { Icon: BadgeCheck, t: "Quality checked", s: "Every laptop is checked before sale" },
            { Icon: ShieldCheck, t: "Testing guarantee", s: "30-day testing guarantee on laptops" },
            { Icon: MapPin, t: "Shop in Kurla", s: "Phoenix Paragon Plaza, Mumbai" },
            { Icon: MessageCircle, t: "Order on WhatsApp", s: "+91 84548 04048" },
          ].map(({ Icon, t, s }) => (
            <div key={t} className="rounded-2xl border border-ink/10 bg-white p-4">
              <Icon size={24} className="text-accent-dark" />
              <p className="mt-2 text-[15px] font-bold text-ink">{t}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-ink/60">{s}</p>
            </div>
          ))}
        </section>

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

        {/* 7b. Free accessories (Admin > Offers) */}
        <div className="mt-8">
          <AccessoriesBand />
        </div>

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
            30-day testing guarantee
          </h2>
          <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-white/75">
            Laptops come with warranty support. Confirm the exact duration for
            your model with the shop — we explain everything in simple words.
          </p>
          <p className="mt-4 text-[14.5px] font-semibold text-white/85">
            Something goes wrong? This is exactly what we do — in this order:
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
            Read warranty &amp; support
          </Link>
        </section>

        {/* 10. Why buy from Noor */}
        <section className="mt-8" aria-label="Why buy from Noor Computers">
          <SectionHead title="Why buy from Noor Computers?" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Quality checked", "Every laptop is quality-tested before it is sold."],
              ["Honest prices", "One clear price on every laptop. No confusion."],
              ["Real shop in Mumbai", "Visit us in Kurla, or order on WhatsApp."],
              ["Easy to buy", "Tap Buy now. We confirm everything on WhatsApp."],
              ["Warranty support", "30-day testing guarantee, explained in simple words."],
              ["Customers trust us", "Rated 4.9★ on Google from 91 reviews."],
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
              ["What does \u201cpreowned\u201d mean here?", "Every laptop had a previous owner and is quality-checked at our Kurla shop before it is listed for sale."],
              ["Is there a warranty?", "Laptops come with a 30-day testing guarantee and warranty support. Confirm the exact duration for your model with the shop — we explain it in simple words."],
              ...(offer.enabled ? [[`How do I get the ${offer.title} offer?`, offer.condition || `Ask us on WhatsApp: +91 84548 04048.`]] : []),
              ...(offer.accessoriesEnabled ? [["Do I really get free accessories?", `Yes — ${offer.accessories.map((a) => a.name.toLowerCase()).join(", ")} come free with every laptop.`]] : []),
              ["How do I order?", "Tap Buy now and send your name and phone number. We confirm stock, delivery and payment with you on WhatsApp: +91 84548 04048."],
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

        {/* 11. Browse more */}
        <section className="mb-10 mt-8" aria-label="Browse more laptops">
          <SectionHead title="Browse more laptops" />
          <div className="flex flex-wrap gap-2">
            {[
              ["HP laptops", "/shop?brand=HP"],
              ["Dell laptops", "/shop?brand=Dell"],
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
