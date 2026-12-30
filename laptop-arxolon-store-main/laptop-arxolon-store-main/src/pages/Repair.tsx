import { useState, type FormEvent } from "react";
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
  Building2,
  Clock3,
  Thermometer,
  Volume2,
} from "lucide-react";
import { addEnquiry, getSettings } from "../api/store";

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
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    issue: "",
    desiredDays: "",
    details: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const update = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.name.trim().length < 3) err.name = "Please enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10) err.phone = "Enter a valid phone number.";
    if (!form.brand.trim()) err.brand = "Which brand is it? e.g. HP, Dell, Lenovo.";
    if (!form.model.trim()) err.model = "Which model is it?";
    if (!form.issue.trim()) err.issue = "Problem simple alfaz mein likhein.";
    setErrors(err);
    if (Object.keys(err).length) return;
    addEnquiry({
      kind: "repair",
      name: form.name.trim(),
      phone: form.phone.trim(),
      brand: form.brand.trim(),
      model: form.model.trim(),
      issue: form.issue.trim(),
      desiredDays: form.desiredDays.trim() || undefined,
      details: form.details.trim() || undefined,
    });
    setSaved(true);
    const lines = [
      "Hello Noor Computers, I need laptop repair.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Laptop: ${form.brand.trim()} ${form.model.trim()}`,
      `Issue: ${form.issue.trim()}`,
    ];
    if (form.desiredDays.trim()) lines.push(`Repair chahiye: ${form.desiredDays.trim()} din mein`);
    if (form.details.trim()) lines.push(`More details: ${form.details.trim()}`);
    lines.push("", "Please tell me the price and time.");
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  };
  const askLink = (service: string) =>
    `https://wa.me/${wa}?text=${encodeURIComponent(
      `Hello Noor Computers, I need help with: ${service}. Please tell me the price and time.`
    )}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink py-14 text-white md:py-20">
        <img src="/images/cat-workstation.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink/90 to-ink/50" />
        <div className="container-x relative">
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

      {/* Repair form */}
      <section className="container-x pb-14 md:pb-20">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-ink/8 bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">Repair form — problem batayein</h2>
            <p className="mt-1.5 text-sm text-ink/55">
              Form submit karein, details hamare paas aa jayengi aur WhatsApp
              bhi khul jayega. Price check ke baad saaf batate hain.
            </p>
            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="r-name">Your name *</label>
                <input id="r-name" className="input" value={form.name} onChange={(e) => update("name")(e.target.value)} placeholder="Your name" />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="r-phone">Phone number *</label>
                <input id="r-phone" type="tel" className="input" value={form.phone} onChange={(e) => update("phone")(e.target.value)} placeholder="+91 98765 43210" />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="r-brand">Brand *</label>
                <input id="r-brand" className="input" value={form.brand} onChange={(e) => update("brand")(e.target.value)} placeholder="HP, Dell, Lenovo…" />
                {errors.brand && <p className="field-error">{errors.brand}</p>}
              </div>
              <div>
                <label className="label" htmlFor="r-model">Model *</label>
                <input id="r-model" className="input" value={form.model} onChange={(e) => update("model")(e.target.value)} placeholder="e.g. Latitude 7490" />
                {errors.model && <p className="field-error">{errors.model}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="r-issue">Issue kya hai? *</label>
                <textarea id="r-issue" rows={3} className="input resize-none" value={form.issue} onChange={(e) => update("issue")(e.target.value)} placeholder="e.g. Screen blank hai, battery charge nahi hoti, laptop slow hai…" />
                {errors.issue && <p className="field-error">{errors.issue}</p>}
              </div>
              <div>
                <label className="label" htmlFor="r-days">Kitne din mein repair chahiye?</label>
                <input id="r-days" inputMode="numeric" className="input" value={form.desiredDays} onChange={(e) => update("desiredDays")(e.target.value)} placeholder="e.g. 2" />
              </div>
              <div>
                <label className="label" htmlFor="r-details">Anything else? (optional)</label>
                <input id="r-details" className="input" value={form.details} onChange={(e) => update("details")(e.target.value)} placeholder="RAM, storage, urgent hai…" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full py-3.5">
                  <MessageCircle size={16} /> Submit &amp; Send on WhatsApp
                </button>
                {saved && (
                  <p className="mt-3 rounded-xl bg-success/10 px-4 py-2.5 text-center text-sm font-semibold text-success">
                    Repair request submit ho gayi hai. WhatsApp par bhi bhej dein, hum jald rabta karenge.
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className="grid gap-4">
            <div className="card-3d relative min-h-52 overflow-hidden rounded-3xl">
              <img src="/images/hero-desk.jpg" alt="Laptop repair desk" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-bold text-white">
                Pehle check, phir saaf price
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-display text-lg font-bold">Ye signs hon to repair ka time hai</h3>
              <ul className="mt-3 grid gap-3 text-sm text-ink/65">
                <li className="flex gap-3"><Thermometer size={18} className="shrink-0 text-accent" /> Laptop zyada garam hota hai ya achanak band ho jata hai</li>
                <li className="flex gap-3"><Volume2 size={18} className="shrink-0 text-accent" /> Fan ki tez awaz, ya ajeeb si clicking sound</li>
                <li className="flex gap-3"><BatteryCharging size={18} className="shrink-0 text-accent" /> Battery jaldi khatam, charge na hona, ya phool jana</li>
                <li className="flex gap-3"><Clock3 size={18} className="shrink-0 text-accent" /> On hone mein bohat time, har kaam slow</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-white">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-neon">
                <Building2 size={20} />
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">Office / bulk repair</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                Office ya school ke kai laptops ki repair/upgrade chahiye?
                Wholesale rates aur process ke liye WhatsApp par quantity
                bata dein — check karke saaf price aur time bata denge.
              </p>
              <a href={askLink("Office / bulk laptop repair")} target="_blank" rel="noreferrer" className="btn-primary mt-4 px-5 py-2.5 text-sm">
                <MessageCircle size={15} /> Bulk repair WhatsApp karein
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
