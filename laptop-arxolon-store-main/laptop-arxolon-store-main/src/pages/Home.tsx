import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Headphones,
  Quote,
  RotateCcw,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { listProducts } from "../api/store";
import { CATEGORIES, TESTIMONIALS } from "../data/seed";
import { formatPrice } from "../lib/format";

const CATEGORY_IMAGES: Record<string, string> = {
  Business: "/images/cat-business.jpg",
  Premium: "/images/cat-premium.jpg",
  Workstation: "/images/cat-workstation.jpg",
};

const WHY_US = [
  {
    icon: BadgeCheck,
    title: "Quality-Tested Laptops",
    text: "Premium refurbished and imported laptops, checked before they reach you.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Available",
    text: "Laptops come with warranty support — ask the shop for the exact duration for your model.",
  },
  {
    icon: Star,
    title: "4.9★ on Google",
    text: "Rated 4.9 stars from 91 Google reviews by customers in Mumbai.",
  },
  {
    icon: Wallet,
    title: "Honest Prices",
    text: "One clear price on every laptop. No confusing discount games.",
  },
  {
    icon: Headphones,
    title: "Simple, Honest Advice",
    text: "Not technical? No problem. Tell us your budget and we will suggest the right laptop in simple words.",
  },
  {
    icon: RotateCcw,
    title: "Genuine Accessories",
    text: "Genuine accessories and reliable customer support with every purchase.",
  },
];

const TICKER_ITEMS = [
  "Premium Refurbished Laptops",
  "Quality Tested",
  "Warranty Available",
  "4.9★ on Google",
  "Kurla, Mumbai",
  "Call / WhatsApp: +91 84548 04048",
];

export function Home() {
  const products = listProducts();
  const deals = [...products].sort((a, b) => a.price - b.price).slice(0, 8);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const heroDeal = deals[0] ?? products[0];

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const categoryCount = (cat: string) =>
    products.filter((p) => p.category === cat).length;

  return (
    <>
      {/* ================= HERO ================= */}
      <section ref={heroRef} className="relative overflow-hidden bg-ink text-white">
        <motion.img
          src="/images/hero-desk.jpg"
          alt=""
          aria-hidden
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 h-full w-full object-cover object-[68%_center] opacity-100 will-change-transform lg:object-[72%_center]"
        />
        {/* Mobile: top-to-bottom shade keeps text readable while the laptop
            stays visible lower down. Desktop: left-to-right as before. */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink/80 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/55 lg:to-ink/10" />
        {/* Orange / white background lights (softer on mobile) */}
        <div aria-hidden className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl lg:bg-accent/35" />
        <div aria-hidden className="pointer-events-none absolute right-1/3 top-0 hidden h-40 w-40 rounded-full bg-white/25 blur-3xl sm:block" />
        <div aria-hidden className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-accent/15 blur-3xl lg:bg-accent/25" />
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-accent via-white to-accent lg:h-2" />
        <div className="grain absolute inset-0 hidden opacity-[0.05] sm:block" />

        <div className="container-x relative grid grid-cols-[minmax(0,1fr)] gap-7 py-10 sm:py-16 md:gap-10 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div className="order-1 min-w-0 lg:order-none">
            <span className="eyebrow inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/50 bg-ink/50 px-3 py-1.5 text-[9px] tracking-[0.16em] text-neon backdrop-blur sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
              Noor Computers · Kurla, Mumbai
            </span>

            <h1 className="mt-4 font-display text-[2.4rem] font-bold leading-[1.05] tracking-tight [text-shadow:0_2px_16px_rgba(3,24,53,0.65)] sm:mt-6 sm:text-5xl lg:text-6xl xl:text-[68px]">
              Find the laptop
              <br />
              that fits{" "}
              <span className="text-neon drop-shadow-[0_2px_12px_rgba(252,145,7,0.45)]">
                your life.
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-[15px] font-medium leading-relaxed text-white/95 [text-shadow:0_1px_10px_rgba(3,24,53,0.85)] sm:mt-5 sm:text-base md:text-lg">
              Premium refurbished &amp; imported laptops from HP, Dell and
              Lenovo — quality-tested, with warranty and one clear price.
              Simple to browse, even if you are not technical.
            </p>

            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <Link to="/shop" className="btn-primary min-w-0 whitespace-nowrap px-2 py-3.5 text-[13px] min-[400px]:text-sm sm:px-7 sm:text-base">
                Shop All Laptops <ArrowRight size={15} className="shrink-0" />
              </Link>
              <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="btn-outline-light min-w-0 whitespace-nowrap bg-ink/35 px-2 py-3.5 text-[13px] backdrop-blur min-[400px]:text-sm sm:px-7 sm:text-base">
                Chat on WhatsApp
              </a>
            </div>

            {/* Trust chips: desktop/tablet only — on mobile they made the hero messy */}
            <div className="mt-6 hidden flex-wrap gap-2 text-xs font-bold sm:flex">
              {["Quality tested", "Warranty available", "Genuine accessories", "Easy WhatsApp enquiry"].map((t) => (
                <span key={t} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-white/85 backdrop-blur">{t}</span>
              ))}
            </div>

          </div>

          {/* Floating deal card — on mobile it comes right after the text so
              the laptop photo is big and visible without much scrolling.
              White card so it pops cleanly on the navy hero. */}
          {heroDeal && (
            <motion.div
              style={{ y: cardY }}
              className="perspective-1000 relative order-2 mx-auto w-full max-w-md will-change-transform lg:order-none lg:col-start-2 lg:row-span-2 lg:ml-auto lg:w-[380px] lg:self-center"
            >
              <div className="animate-floaty tilt-card preserve-3d relative z-10 overflow-hidden rounded-3xl border border-white/60 bg-white p-3.5 text-ink shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)] sm:p-4">
                <div className="relative -mx-3.5 -mt-3.5 sm:-mx-4 sm:-mt-4">
                  <img
                    src={heroDeal.image}
                    alt={heroDeal.name}
                    className="h-56 w-full object-cover min-[400px]:h-60 sm:h-52"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                    Good value pick
                  </span>
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/25 to-transparent" />
                </div>
                <p className="text-clamp-2 mt-3.5 text-base font-bold leading-snug text-ink">
                  {heroDeal.name}
                </p>
                {[heroDeal.specs.cpu, heroDeal.specs.ram, heroDeal.specs.storage]
                  .filter(Boolean).length > 0 && (
                  <p className="mt-1 truncate text-xs font-semibold text-ink/55">
                    {[heroDeal.specs.cpu, heroDeal.specs.ram, heroDeal.specs.storage]
                      .filter(Boolean)
                      .join("  ·  ")}
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-display text-[1.65rem] font-black leading-none tabular-nums text-ink">
                    {formatPrice(heroDeal.price)}
                  </span>
                  <Link
                    to={`/product/${heroDeal.id}`}
                    className="shine shrink-0 rounded-full bg-accent px-5 py-2.5 text-sm font-black text-white shadow-lg shadow-accent/30 transition hover:bg-accent-dark"
                  >
                    View laptop →
                  </Link>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-6 left-6 h-40 w-40 rounded-full bg-accent/40 blur-3xl" />
            </motion.div>
          )}

          {/* Stats — compact single row on mobile, below the laptop card */}
          <dl className="order-3 grid grid-cols-4 gap-2 lg:order-none lg:col-start-1 lg:max-w-lg lg:gap-6">
            {[
              ["4.9★", "Customer Rating"],
              ["5,000+", "Happy Customers"],
              ["100%", "Genuine Stock"],
              ["91", "Google Reviews"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-0 border-l-[3px] border-accent pl-2 sm:pl-3">
                <dt className="font-display text-[15px] font-bold tabular-nums min-[400px]:text-base sm:text-xl md:text-2xl">
                  {value}
                </dt>
                <dd className="mt-0.5 text-[8.5px] font-bold uppercase leading-tight tracking-wide text-white/65 sm:text-[11px] sm:tracking-wider">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= TICKER ================= */}
      <div className="overflow-hidden border-y border-ink/8 bg-white py-3.5">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (item, i) => (
              <span
                key={i}
                className="flex items-center gap-10 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-ink/70"
              >
                {item}
                <span className="text-accent">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      {/* ================= CATEGORIES (compact) ================= */}
      <section className="container-x py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow">Shop by category</span>
            <h2 className="mt-1.5 font-display text-2xl font-bold md:text-3xl">
              Simple choices, clear prices
            </h2>
          </div>
          <Link
            to="/shop"
            className="group flex items-center gap-1.5 text-sm font-bold text-accent"
          >
            View all laptops
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="perspective-1000 mt-6 grid grid-cols-3 gap-3 sm:gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${encodeURIComponent(cat)}`}
              className="card-3d group overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-sm"
              aria-label={`${cat} laptops`}
            >
              <span className="relative block overflow-hidden">
                <img
                  src={CATEGORY_IMAGES[cat]}
                  alt={`${cat} laptops`}
                  loading="lazy"
                  className="h-24 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-36 lg:h-44"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-accent to-neon" />
              </span>
              <span className="block px-2.5 py-2.5 sm:px-4 sm:py-3">
                <span className="block truncate font-display text-[13px] font-bold text-ink min-[400px]:text-sm sm:text-lg">
                  {cat}
                </span>
                <span className="mt-1 flex items-center justify-between gap-1">
                  <span className="whitespace-nowrap text-[10px] font-semibold text-ink/50 sm:text-xs">
                    {categoryCount(cat)} models
                  </span>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-accent sm:h-8 sm:w-8">
                    <ChevronRight size={13} />
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= HOT DEALS ================= */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Best value</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                Laptops Under ₹30,000
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center gap-1.5 text-sm font-bold text-accent"
            >
              All laptops
              <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {deals.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <div className="grain absolute inset-0 opacity-[0.06]" />
        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-neon/20 blur-3xl" />

        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-neon">Why trust Noor Computers</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              What we give you — every single order
            </h2>
            <p className="mt-4 text-white/60">
              Mumbai&apos;s trusted destination for premium refurbished &amp;
              imported laptops, right here in Kurla.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card-3d group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-neon/40 hover:bg-white/[0.07]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent to-neon shadow-lg shadow-accent/30">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SPLIT BANNERS ================= */}
      <section className="container-x py-10 md:py-14">
        <div className="perspective-1000 grid gap-5 lg:grid-cols-2">
          <Link
            to="/shop?category=Premium"
            className="card-3d group relative h-52 overflow-hidden rounded-3xl bg-ink sm:h-60 lg:h-64"
          >
            <img
              src="/images/banner-premium-lifestyle.jpg"
              alt="Premium laptops"
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="badge bg-neon text-ink">Premium Collection</span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white md:text-3xl">
                Slim, premium, like-new feel.
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-white/75">
                HP Spectre, Dell XPS and more premium laptops at honest
                refurbished prices.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-neon">
                Explore premium laptops
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?category=Business"
            className="card-3d group relative h-52 overflow-hidden rounded-3xl bg-ink sm:h-60 lg:h-64"
          >
            <img
              src="/images/banner-business-desk.jpg"
              alt="Business laptops"
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="badge bg-accent text-white">Business Ready</span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white md:text-3xl">
                Work anywhere. Depend on it.
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-white/75">
                Dell Latitude, HP EliteBook and ThinkPad business laptops,
                quality-tested with warranty.
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">
                Explore business laptops
                <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ================= FEATURED ================= */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Hand-picked</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
                Featured Picks
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center gap-1.5 text-sm font-bold text-accent"
            >
              Browse everything
              <ArrowRight size={15} className="transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Google reviews · 4.9★ (91 reviews)</span>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            What our customers say
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="card flex flex-col p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Quote size={26} className="text-accent/25" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/8 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent to-neon font-display text-sm font-bold text-white">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
                <span className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={13} className="fill-gold text-gold" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ================= BRANDS ================= */}
      <section className="border-y border-ink/8 bg-white py-10">
        <div className="container-x flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-ink/40">
            Brands we stock
          </span>
          {["HP", "DELL", "LENOVO"].map((b) => (
            <span
              key={b}
              className="font-display text-xl font-bold tracking-tight text-ink/35 transition hover:text-ink md:text-2xl"
            >
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* ================= HOW BUYING WORKS ================= */}
      <section className="bg-ink py-14 text-white md:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-neon">Easy for everyone</span>
              <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Buying a laptop is simple here</h2>
            </div>
            <span className="badge bg-white/10 text-white">★ 4.9 on Google · 91 reviews</span>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              ["1", "Choose your laptop", "Browse clear prices and simple details. Not sure? Tell us your budget — we will suggest the right one."],
              ["2", "Confirm on WhatsApp", "Message us on +91 84548 04048 to confirm stock, warranty and the final price. No confusion."],
              ["3", "Visit or arrange delivery", "Come to our Kurla store to see your laptop, or arrange delivery and payment with the shop."],
            ].map(([n, title, text]) => (
              <div key={n} className="rounded-3xl border border-white/10 bg-white/[0.05] p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-accent to-neon font-display text-lg font-bold text-white">{n}</span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-6 text-ink md:p-7">
            <div>
              <p className="font-display text-lg font-bold">Visit Noor Computers, Kurla</p>
              <p className="mt-1 text-sm text-ink/60">UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri Marg, Kurla West, Mumbai · Opens 11 AM</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb" target="_blank" rel="noreferrer" className="btn-dark px-6 py-3 text-sm">Open in Google Maps</a>
              <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="btn-primary px-6 py-3 text-sm">WhatsApp the Shop</a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink via-ink-700 to-accent px-7 py-12 text-center text-white md:px-16 md:py-16">
          <div className="grain absolute inset-0 opacity-10" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Not sure which laptop you need?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Tell us your budget and usage — our team will recommend the right
              machine within minutes. Free, honest advice.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-light px-7 py-3.5">
                Get Free Advice
              </Link>
              <a
                href="https://wa.me/918454804048"
                target="_blank"
                rel="noreferrer"
                className="btn-outline-light px-7 py-3.5"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;