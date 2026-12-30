import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Handshake,
  HeartHandshake,
  Laptop,
  Lightbulb,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { getSettings } from "../api/store";

const STATS: Array<[string, string]> = [
  ["4.9★", "Customer rating"],
  ["5,000+", "Happy customers"],
  ["100%", "Genuine stock"],
  ["91", "Google reviews"],
];

const JOURNEY = [
  {
    icon: MapPin,
    title: "A small beginning in Kurla",
    text: "Noor Computers started with one simple idea in Kurla, Mumbai: a good laptop should not cost a fortune. We began by helping students and office users nearby find reliable machines they could actually afford.",
  },
  {
    icon: Users,
    title: "Customers who came back",
    text: "Word spread the honest way — one happy customer telling the next. Families, students and small businesses across Mumbai started trusting us for premium HP, Dell and Lenovo laptops at one clear price.",
  },
  {
    icon: TrendingUp,
    title: "Growing with trust",
    text: "Today we have served 5,000+ happy customers and hold a 4.9-star Google rating from 91 reviews. Every laptop is still quality-tested before it is sold, exactly like day one.",
  },
  {
    icon: Sparkles,
    title: "Now online, still personal",
    text: "This website brings our Kurla store to your phone. Browse laptops, see one clear price, and confirm everything with a real person on WhatsApp — no confusion, no pressure.",
  },
];

const WHAT_WE_DO = [
  {
    icon: Laptop,
    title: "Premium refurbished laptops",
    text: "Business-class HP, Dell and Lenovo laptops — EliteBook, Latitude, ThinkPad, XPS and more — carefully selected and quality-tested before they reach you.",
  },
  {
    icon: MonitorSmartphone,
    title: "Imported machines",
    text: "Imported premium models that are hard to find locally, checked thoroughly so you get flagship quality at a refurbished price.",
  },
  {
    icon: ShieldCheck,
    title: "Warranty support",
    text: "Laptops come with warranty support. Confirm the exact duration for your model with the shop — we explain everything in simple words, without fine print.",
  },
  {
    icon: PackageCheck,
    title: "Genuine accessories",
    text: "Genuine chargers, bags, mice and other accessories, so your laptop is ready to use from the first day.",
  },
  {
    icon: BatteryCharging,
    title: "Quality testing",
    text: "Battery, keyboard, screen, ports and performance — every machine is tested before it is listed, so what you see is what you get.",
  },
  {
    icon: MessageCircle,
    title: "Easy WhatsApp ordering",
    text: "Not technical? Message us your budget and work, and we will suggest the right laptop in simple words. Confirm stock and payment on WhatsApp.",
  },
];

const VALUES = [
  {
    icon: BadgeCheck,
    title: "Quality tested",
    text: "Every premium refurbished and imported laptop is quality-tested before it is sold.",
  },
  {
    icon: Target,
    title: "One clear price",
    text: "Ek saaf price har laptop par — no messy discount games, so you can decide easily.",
  },
  {
    icon: Handshake,
    title: "Honest advice",
    text: "If a cheaper laptop fits your needs better, we will tell you. Simple words, no pressure.",
  },
  {
    icon: HeartHandshake,
    title: "After-sale care",
    text: "Genuine accessories and reliable customer support after your purchase, whenever you need us.",
  },
];

export function About() {
  const settings = getSettings();

  return (
    <>
      {/* Hero / introduction */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-24">
        <img
          src="/images/store-visit.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="container-x relative">
          <span className="eyebrow text-neon">Company · About Noor Computers</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Premium laptops, honest prices.
          </h1>
          <p className="mt-4 max-w-xl text-white/65">
            Noor Computers is Mumbai&apos;s trusted destination for premium
            refurbished &amp; imported laptops, located at Phoenix Paragon
            Plaza, Kurla West. Quality-tested machines, warranty support and
            one clear price — that is our promise.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary px-7 py-3.5">
              Shop All Laptops <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/918454804048"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-light px-7 py-3.5"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="section container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="/images/about-store.jpg"
                alt="Inside the Noor Computers store in Kurla, Mumbai"
                className="aspect-[4/3] w-full object-cover" loading="eager"
              />
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-ink/50">Noor Computers · Phoenix Paragon Plaza, Kurla West, Mumbai</p>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-accent px-6 py-5 text-white shadow-2xl md:block">
              <p className="font-display text-3xl font-bold">4.9★</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                Google rating
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              A store built on trust
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/65 md:text-base">
              <p>
                Noor Computers is Mumbai&apos;s trusted destination for premium
                refurbished &amp; imported laptops. We offer quality-tested
                laptops with warranty, genuine accessories, and reliable
                customer support at affordable prices. 50,000+ happy customers
                trust Noor Computers — visit our store today and find your
                perfect laptop.
              </p>
              <p>
                Buying a refurbished laptop should be simple. At Noor
                Computers, every machine is{" "}
                <strong className="text-ink">quality-tested</strong> and sold
                with warranty support and genuine accessories.
              </p>
              <p>
                Students, office users and professionals across Mumbai choose
                us for premium HP, Dell and Lenovo laptops at honest prices —
                rated{" "}
                <strong className="text-ink">
                  4.9 stars from 91 Google reviews
                </strong>
                .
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
          {STATS.map(([value, label]) => (
            <div key={label} className="border-l-4 border-accent pl-5">
              <p className="font-display text-3xl font-bold md:text-4xl">{value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-ink/45">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our journey / growing story */}
      <section className="section container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Our journey</span>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            Chhoti shuruaat, bharose ki growth
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/60 md:text-base">
            We did not grow through big advertisements. We grew because
            customers trusted us, came back, and sent their friends and family.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
          {JOURNEY.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="card relative overflow-hidden p-6">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-bold text-ink/[0.05]"
              >
                {i + 1}
              </span>
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-accent to-neon text-white shadow-lg shadow-accent/25">
                  <Icon size={21} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              Everything your laptop needs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/60 md:text-base">
              From choosing the right machine to warranty and accessories, we
              keep it simple for every customer — technical or not.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_DO.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card p-6 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-neon">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
              </div>
            ))}
          </div>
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

      {/* Vision */}
      <section className="relative overflow-hidden bg-ink py-16 text-white md:py-20">
        <img
          src="/images/hero-desk.jpg"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="container-x relative grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <span className="eyebrow text-neon">Our vision</span>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Har student, har professional ke liye sahi laptop
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Our goal is simple: Mumbai mein koi bhi achha laptop sirf price
              ki wajah se na rukay. We want to keep growing the same way we
              started — quality-tested machines, one clear price, and support
              that treats you like family.
            </p>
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
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur"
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
          <Link to="/store" className="btn-outline px-7 py-3.5">
            Talk to {settings.storeName}
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
