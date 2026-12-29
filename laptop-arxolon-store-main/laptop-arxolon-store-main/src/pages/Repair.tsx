import {
  BadgeCheck,
  BatteryCharging,
  Camera,
  ClipboardCheck,
  Cpu,
  Keyboard,
  MemoryStick,
  MessageCircle,
  Monitor,
  PackageCheck,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { getSettings } from "../api/store";

const SERVICES = [
  {
    icon: Monitor,
    title: "Screen repair",
    text: "Cracked, blank or flickering screen? We replace laptop screens for HP, Dell and Lenovo.",
  },
  {
    icon: BatteryCharging,
    title: "Battery change",
    text: "Battery finishing too fast or not charging? Get a genuine, tested battery fitted.",
  },
  {
    icon: Keyboard,
    title: "Keyboard repair",
    text: "Keys not working or broken? We repair and replace laptop keyboards.",
  },
  {
    icon: MemoryStick,
    title: "RAM & SSD upgrade",
    text: "Slow laptop? More RAM or a fast SSD makes it feel new again.",
  },
  {
    icon: Cpu,
    title: "Software & Windows",
    text: "Windows install, virus removal, drivers and everyday software problems fixed.",
  },
  {
    icon: Wrench,
    title: "General service",
    text: "Heating, fan noise, loose hinges or any other problem — bring it in, we will check.",
  },
];

const PROCESS = [
  {
    icon: ClipboardCheck,
    title: "1. Pehle check",
    text: "Laptop store par le aayein ya WhatsApp par problem batayein. Hum pehle check karke asal problem samjhte hain — bina check kiye koi price nahi batate.",
  },
  {
    icon: MessageCircle,
    title: "2. Price saaf batate hain",
    text: "Check ke baad repair ki price aur time saaf alfaz mein batate hain. Koi chhupa hua charge nahi, koi confusion nahi.",
  },
  {
    icon: BadgeCheck,
    title: "3. Aap ki marzi se repair",
    text: "Repair sirf tab shuru hoti hai jab aap haan kahein. Price pasand na aye to laptop wapas le jayein, koi pressure nahi.",
  },
  {
    icon: PackageCheck,
    title: "4. Test karke wapas",
    text: "Repair ke baad laptop achhi tarah test karke dete hain, taake aap ko tasalli ho ke problem theek ho gayi hai.",
  },
];

const BRANDS = ["Dell", "HP", "Lenovo", "ThinkPad", "EliteBook", "Latitude", "XPS", "ProBook", "ZBook"];

const FAQS = [
  {
    q: "Repair ki price kitni hogi?",
    a: "Price problem par depend karti hai — screen, battery ya software, sab ki price alag hoti hai. Is liye pehle laptop check karte hain, phir saaf price batate hain. Repair aap ki marzi ke baghair shuru nahi hoti.",
  },
  {
    q: "Kya main WhatsApp par photo bhej kar pooch sakta hoon?",
    a: "Ji haan, ye sab se easy tareeqa hai. Laptop ki photo aur problem simple alfaz mein WhatsApp par bhej dein. Hum dekh kar guide kar denge ke store par lana hai ya problem chhoti hai. Final price checking ke baad confirm hoti hai.",
  },
  {
    q: "Mera data safe rahega?",
    a: "Aap ka data aap ki amanat hai. Repair ke dauran data ko haath nahi lagaya jata. Phir bhi, agar data bohat important hai to pehle apni copy bana lein aur store par bata dein, hum extra khayal rakhenge.",
  },
  {
    q: "Repair mein kitna time lagega?",
    a: "Time problem par depend karta hai. Check karne ke baad hum time bhi saaf bata dete hain, taake aap ko andaza ho ke laptop kab milega.",
  },
  {
    q: "Kin brands ki repair hoti hai?",
    a: "Hum Dell, HP aur Lenovo ke laptops ki repair karte hain — Latitude, EliteBook, ThinkPad, XPS, ProBook aur ZBook jaise models jo hum apni shop par bechte bhi hain. Apna model WhatsApp par bata kar confirm kar lein.",
  },
  {
    q: "Repair ke baad phir problem aa jaye to?",
    a: "Laptop test karke dete hain taake problem dobara na aye. Phir bhi koi masla ho to store par le aayein ya WhatsApp karein, hum check karke guide karenge.",
  },
];

export function Repair() {
  const settings = getSettings();
  const wa = settings.whatsapp.replace(/[^\d]/g, "");
  const askLink = (service: string) =>
    `https://wa.me/${wa}?text=${encodeURIComponent(
      `Hello Noor Computers, I need help with: ${service}. Please tell me the price and time.`
    )}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-14 text-white md:py-20">
        <div className="container-x">
          <span className="eyebrow text-neon">Repair</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Laptop repair, <span className="text-neon">simple and honest.</span>
          </h1>
          <p className="mt-4 max-w-xl text-white/60">
            Screen, battery, keyboard, upgrade or software — message us on
            WhatsApp or visit our Kurla store. We check first, then tell you
            the price.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="badge bg-white/10 text-white">★ 4.9 on Google · 91 reviews</span>
            <span className="badge bg-white/10 text-white">{settings.hours}</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section container-x">
        <h2 className="font-display text-2xl font-bold md:text-3xl">What we repair</h2>
        <p className="mt-2 max-w-xl text-sm text-ink/55">
          Tap any service to ask on WhatsApp. We will check your laptop and
          tell you the price before starting any work.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card flex flex-col p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/55">{text}</p>
              <a
                href={askLink(title)}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-5 px-5 py-2.5 text-sm"
              >
                <MessageCircle size={15} /> Ask on WhatsApp
              </a>
            </div>
          ))}
        </div>

        {/* Repair process */}
        <div className="mt-14">
          <span className="eyebrow">Repair process</span>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Repair kaise hoti hai? 4 easy steps
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brands + data safety + photo */}
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="card p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-neon">
              <Wrench size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold">Kin brands ki repair?</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/55">
              Jo brands hum bechte hain, unhi ki repair mein hum expert hain:
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {BRANDS.map((b) => (
                <span key={b} className="badge bg-ink/5 text-ink/70">{b}</span>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-neon">
              <ShieldCheck size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold">Aap ka data safe</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/55">
              Aap ki files aur photos aap ki amanat hain. Repair ke dauran
              data ko haath nahi lagaya jata. Important data ho to pehle apni
              copy bana lein aur humein bata dein — hum extra khayal rakhenge.
            </p>
          </div>
          <div className="card p-6">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-neon">
              <Camera size={22} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold">Photo bhej kar poochein</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/55">
              Store aane se pehle WhatsApp par laptop ki photo aur problem
              bhej dein. Hum bata denge ke kya masla lagta hai aur store par
              kab lana hai.
            </p>
            <a
              href={askLink("Laptop repair — photo bhej raha hoon")}
              target="_blank"
              rel="noreferrer"
              className="btn-outline mt-4 px-5 py-2.5 text-sm"
            >
              <MessageCircle size={15} /> Photo WhatsApp karein
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-ink px-6 py-8 text-white md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-bold">Not sure what the problem is?</h2>
              <p className="mt-1.5 max-w-lg text-sm text-white/60">
                Call or WhatsApp us and describe the problem in simple words.
                Or bring the laptop to our store in Kurla West, Mumbai.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={askLink("Laptop repair")}
                target="_blank"
                rel="noreferrer"
                className="btn-primary px-6 py-3 text-sm"
              >
                <MessageCircle size={15} /> WhatsApp Us
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="btn-outline-light px-6 py-3 text-sm"
              >
                <Phone size={15} /> {settings.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container-x pt-0">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">Common questions</span>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Repair se pehle ke sawal
          </h2>
          <div className="mt-6 grid gap-3">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="card group p-5">
                <summary className="cursor-pointer list-none font-display font-bold marker:hidden">
                  {q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Repair;
