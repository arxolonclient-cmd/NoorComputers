import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Handshake,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";
import { getSettings } from "../api/store";

const VALUES = [
  {
    icon: BadgeCheck,
    title: "Quality tested",
    text: "Every premium refurbished and imported laptop is quality-tested before it is sold.",
  },
  {
    icon: Handshake,
    title: "Honest advice",
    text: "If a cheaper laptop fits your needs better, we will tell you. Simple words, no pressure.",
  },
  {
    icon: HeartHandshake,
    title: "After-sale care",
    text: "Genuine accessories and reliable customer support after your purchase.",
  },
  {
    icon: Target,
    title: "Fair pricing",
    text: "One clear price on every laptop, so you can decide easily.",
  },
];

export function About() {
  const settings = getSettings();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <img
          src="/images/store-visit.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="container-x relative">
          <span className="eyebrow text-neon">About Noor Computers</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Premium laptops, honest prices.
          </h1>
          <p className="mt-4 max-w-xl text-white/65">
            Noor Computers is Mumbai&apos;s trusted destination for premium
            refurbished &amp; imported laptops, located at Phoenix Paragon
            Plaza, Kurla West.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/about-store.jpg"
                alt="Noor Computers laptop"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-accent px-6 py-5 text-white shadow-2xl md:block">
              <p className="font-display text-3xl font-bold">4.9★</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Google rating
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow">Our story</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              A store built on trust
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65 md:text-base">
              <p>
                Buying a refurbished laptop should be simple. At Noor
                Computers, every machine is <strong className="text-ink">quality-tested</strong> and
                sold with warranty support and genuine accessories.
              </p>
              <p>
                Students, office users and professionals across Mumbai choose
                us for premium HP, Dell and Lenovo laptops at honest prices —
                rated <strong className="text-ink">4.9 stars from 91 Google reviews</strong>.
              </p>
              <p>
                Visit us at UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri
                Marg, Kurla West, Mumbai, or message us on WhatsApp and we will
                help you pick the right laptop in simple words.
              </p>
            </div>
            <Link to="/shop" className="btn-primary mt-7 px-7 py-3.5">
              Explore our laptops <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-14">
        <div className="container-x grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            ["4.9/5", "Google rating"],
            ["91", "Google reviews"],
            ["21", "Laptops listed"],
            ["Kurla", "Mumbai store"],
          ].map(([value, label]) => (
            <div key={label} className="border-l-4 border-accent pl-5">
              <p className="font-display text-3xl font-bold md:text-4xl">{value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/45">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Why trust us</span>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            The Noor Computers standard
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="card p-6 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent to-neon text-white shadow-lg shadow-accent/25">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Warranty promise */}
      <section className="bg-ink py-16 text-white">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <span className="eyebrow text-neon">Peace of mind</span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Warranty & support, without the fine print
            </h2>
          </div>
          <div className="grid gap-5 lg:col-span-2 sm:grid-cols-2">
            {[
              [ShieldCheck, "Warranty Available", "Laptops come with warranty support — confirm the exact duration for your model with the shop."],
              [Lightbulb, "Simple Advice", "Not technical? Tell us your budget and we will suggest the right laptop in simple words."],
              [BadgeCheck, "Quality Tested", "Every laptop is quality-tested before it is sold."],
              [Handshake, "Dedicated Support", "Call or WhatsApp +91 84548 04048 for stock, warranty and accessories."],
            ].map(([Icon, title, text]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <div
                  key={title as string}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <I size={22} className="text-neon" />
                  <h3 className="mt-3 font-display font-bold">{title as string}</h3>
                  <p className="mt-1.5 text-sm text-white/55">{text as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section container-x text-center">
        <h2 className="font-display text-3xl font-bold md:text-4xl">
          Ready to find your next laptop?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-ink/55">
          Browse the full catalog or message us for a free recommendation based
          on your budget.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn-primary px-7 py-3.5">
            Shop All Laptops
          </Link>
          <Link to="/contact" className="btn-outline px-7 py-3.5">
            Talk to {settings.storeName}
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
