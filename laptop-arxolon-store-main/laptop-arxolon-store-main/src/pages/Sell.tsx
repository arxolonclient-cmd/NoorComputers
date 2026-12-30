import { useState, type FormEvent } from "react";
import {
  BadgeIndianRupee,
  BatteryCharging,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  MessageCircle,
  Package,
  Phone,
  Receipt,
  Sparkles,
  Store,
  Wallet,
  Building2,
  Handshake,
  Layers,
} from "lucide-react";
import { addEnquiry, getSettings } from "../api/store";

const CONDITIONS = ["Working perfectly", "Working, some wear", "Battery / screen issue", "Not working"];

const STEPS = [
  {
    icon: ClipboardCheck,
    title: "1. Tell us about your laptop",
    text: "Fill the simple form below — brand, model and condition. It takes one minute. You can also send photos of the laptop on WhatsApp.",
  },
  {
    icon: MessageCircle,
    title: "2. Send on WhatsApp",
    text: "Your details open in WhatsApp, ready to send. Just press send — no account, no app download, nothing technical.",
  },
  {
    icon: Store,
    title: "3. We check your laptop",
    text: "Bring the laptop to our Kurla store, or first talk to us on WhatsApp. We check the screen, battery, keyboard and overall condition in front of you.",
  },
  {
    icon: BadgeIndianRupee,
    title: "4. Get the best price & payment",
    text: "After checking, we tell you our best price clearly. If you are happy, payment is done right away. If not, no pressure — take your laptop back.",
  },
];

const GOOD_PRICE = [
  {
    icon: CheckCircle2,
    title: "Working condition",
    text: "Laptop on hota ho, screen aur keyboard theek hon to sab se achhi price milti hai.",
  },
  {
    icon: Package,
    title: "Charger, box & accessories",
    text: "Original charger saath ho to price behtar hoti hai. Box aur bag ho to aur bhi acha.",
  },
  {
    icon: Receipt,
    title: "Bill available",
    text: "Purchase bill ho to le aayein — is se process easy hota hai aur price par bhi acha asar padta hai.",
  },
  {
    icon: Sparkles,
    title: "Clean & complete",
    text: "Laptop saaf ho, koi part missing na ho, to checking jaldi hoti hai aur price bhi achhi milti hai.",
  },
];

const PRICE_FACTORS = [
  {
    icon: Cpu,
    title: "Model & age",
    text: "Newer model aur powerful processor (jaise Core i5 / i7) ki price zyada hoti hai. Purana model ho to price kam ho jati hai.",
  },
  {
    icon: BatteryCharging,
    title: "Battery & condition",
    text: "Battery backup, screen ki halat, body par scratches ya damage — ye sab price mein count hota hai.",
  },
  {
    icon: ClipboardCheck,
    title: "RAM & storage",
    text: "Zyada RAM aur SSD storage wale laptop ki demand zyada hoti hai, is liye price bhi behtar milti hai.",
  },
];

const FAQS = [
  {
    q: "Mere laptop ki kitni price milegi?",
    a: "Price laptop ke model, age aur condition par depend karti hai. Hum yahan koi fixed price promise nahi karte — pehle laptop check karte hain, phir saaf price batate hain. Pasand aye to bech dein, na aye to koi pressure nahi.",
  },
  {
    q: "Kya main WhatsApp par photo bhej kar price pooch sakta hoon?",
    a: "Ji haan. Form bhar kar ya seedha WhatsApp par laptop ki photos aur model bhej dein. Hum dekh kar guide kar denge ke store par lana worth hai ya nahi. Final price checking ke baad hi confirm hoti hai.",
  },
  {
    q: "Payment kaise milegi?",
    a: "Laptop check hone aur price final hone ke baad payment usi waqt kar di jati hai. Payment ka tareeqa store par confirm kar lein — jo aap ke liye easy ho, waisa karenge.",
  },
  {
    q: "Mera data laptop mein hai, wo kya hoga?",
    a: "Apna personal data pehle khud copy karke delete kar dein, ye sab se safe hai. Agar help chahiye to store par bata dein, hum guide kar denge.",
  },
  {
    q: "Kya aap kharab / band laptop bhi lete hain?",
    a: "Condition jo bhi ho, WhatsApp par bata dein ya store par le aayein. Check karke bata denge ke is ki koi price ban sakti hai ya nahi.",
  },
  {
    q: "Store kahan hai aur kab aaun?",
    a: "UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri Marg, Kurla West, Mumbai. Store subah 11 baje khulta hai. Aane se pehle WhatsApp par message kar dein to aap ka time bachega.",
  },
];

export function Sell() {
  const settings = getSettings();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    generation: "",
    boughtPrice: "",
    expectedPrice: "",
    condition: CONDITIONS[0],
    details: "",
  });
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (!form.model.trim()) err.model = "Which model is it? e.g. EliteBook 840 G8.";
    setErrors(err);
    if (Object.keys(err).length) return;

    // Save into the management portal first, then open WhatsApp.
    addEnquiry({
      kind: "sell",
      name: form.name.trim(),
      phone: form.phone.trim(),
      brand: form.brand.trim(),
      model: form.model.trim(),
      generation: form.generation.trim() || undefined,
      boughtPrice: form.boughtPrice.trim() || undefined,
      expectedPrice: form.expectedPrice.trim() || undefined,
      condition: form.condition,
      details: form.details.trim() || undefined,
    });
    setSaved(true);

    const lines = [
      "Hello Noor Computers, I want to sell my laptop.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Brand: ${form.brand.trim()}`,
      `Model: ${form.model.trim()}`,
    ];
    if (form.generation.trim()) lines.push(`Generation: ${form.generation.trim()}`);
    if (form.boughtPrice.trim()) lines.push(`Bought for: ${form.boughtPrice.trim()}`);
    if (form.expectedPrice.trim()) lines.push(`I want approx: ${form.expectedPrice.trim()}`);
    lines.push(`Condition: ${form.condition}`);
    if (form.details.trim()) lines.push(`More details: ${form.details.trim()}`);
    lines.push("", "Please tell me your best price.");

    const wa = settings.whatsapp.replace(/[^\d]/g, "");
    window.open(
      `https://wa.me/${wa}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink py-14 text-white md:py-20">
        <img src="/images/banner-business-desk.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink/90 to-ink/50" />
        <div className="container-x relative">
          <span className="eyebrow text-neon">Sell</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Sell your old laptop, <span className="text-neon">easy and honest.</span>
          </h1>
          <p className="mt-4 max-w-xl text-white/60">
            Tell us about your laptop on WhatsApp. We check it and give you our
            best price — no confusing forms, no pressure.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="badge bg-white/10 text-white">★ 4.9 on Google · 91 reviews</span>
            <span className="badge bg-white/10 text-white">Kurla West, Mumbai</span>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section container-x pb-0">
        <span className="eyebrow">How selling works</span>
        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
          Sell in 4 easy steps
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Icon size={22} />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Good price tips + price factors */}
      <section className="section container-x pb-0">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Achhi price ke liye</span>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Kin laptops ki achhi price milti hai?
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {GOOD_PRICE.map(({ icon: Icon, title, text }) => (
                <div key={title} className="card p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-3 font-display font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/55">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">Price kis par depend karti hai</span>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Price kaise decide hoti hai?
            </h2>
            <div className="mt-6 grid gap-4">
              {PRICE_FACTORS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="card flex gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-neon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/55">{text}</p>
                  </div>
                </div>
              ))}
              <div className="flex gap-4 rounded-3xl bg-ink p-5 text-white">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-neon">
                  <Wallet size={20} />
                </span>
                <div>
                  <h3 className="font-display font-bold">Payment check ke baad, usi waqt</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    Price final ho jaye to payment ke liye wait nahi karna
                    padta. Payment ka tareeqa store par aap se confirm karke
                    wahi use karte hain jo aap ke liye easy ho.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section container-x">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-ink/8 bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">Your laptop details</h2>
            <p className="mt-1.5 text-sm text-ink/55">
              Fill this in and press the green button. WhatsApp will open with
              everything ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="s-name">Your name *</label>
                <input
                  id="s-name"
                  className="input"
                  value={form.name}
                  onChange={(e) => update("name")(e.target.value)}
                  placeholder="Your name"
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="s-phone">Phone number *</label>
                <input
                  id="s-phone"
                  type="tel"
                  className="input"
                  value={form.phone}
                  onChange={(e) => update("phone")(e.target.value)}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="field-error">{errors.phone}</p>}
              </div>
              <div>
                <label className="label" htmlFor="s-brand">Brand *</label>
                <input
                  id="s-brand"
                  className="input"
                  value={form.brand}
                  onChange={(e) => update("brand")(e.target.value)}
                  placeholder="HP, Dell, Lenovo…"
                />
                {errors.brand && <p className="field-error">{errors.brand}</p>}
              </div>
              <div>
                <label className="label" htmlFor="s-model">Model *</label>
                <input
                  id="s-model"
                  className="input"
                  value={form.model}
                  onChange={(e) => update("model")(e.target.value)}
                  placeholder="e.g. EliteBook 840 G8"
                />
                {errors.model && <p className="field-error">{errors.model}</p>}
              </div>
              <div>
                <label className="label" htmlFor="s-generation">Generation</label>
                <input
                  id="s-generation"
                  className="input"
                  value={form.generation}
                  onChange={(e) => update("generation")(e.target.value)}
                  placeholder="e.g. Core i5, 11th Gen"
                />
              </div>
              <div>
                <label className="label" htmlFor="s-bought">Kitne mein khareeda tha?</label>
                <input
                  id="s-bought"
                  inputMode="numeric"
                  className="input"
                  value={form.boughtPrice}
                  onChange={(e) => update("boughtPrice")(e.target.value)}
                  placeholder="e.g. ₹45,000"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="s-expected">Approx kitne mein sell karna hai?</label>
                <input
                  id="s-expected"
                  inputMode="numeric"
                  className="input"
                  value={form.expectedPrice}
                  onChange={(e) => update("expectedPrice")(e.target.value)}
                  placeholder="e.g. ₹25,000 approx"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="s-condition">Condition</label>
                <select
                  id="s-condition"
                  className="input"
                  value={form.condition}
                  onChange={(e) => update("condition")(e.target.value)}
                >
                  {CONDITIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="s-details">Anything else? (optional)</label>
                <textarea
                  id="s-details"
                  rows={3}
                  className="input resize-none"
                  value={form.details}
                  onChange={(e) => update("details")(e.target.value)}
                  placeholder="RAM, storage, battery backup, any problem…"
                />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full py-3.5">
                  <MessageCircle size={16} /> Submit &amp; Send on WhatsApp
                </button>
                {saved && (
                  <p className="mt-3 rounded-xl bg-success/10 px-4 py-2.5 text-center text-sm font-semibold text-success">
                    Details submit ho gayi hain. WhatsApp par bhi bhej dein, hum jald rabta karenge.
                  </p>
                )}
                <p className="mt-3 text-center text-xs text-ink/45">
                  We do not promise a price here. First we check your laptop,
                  then we tell you our best price.
                </p>
              </div>
            </form>
          </div>

          <div className="card overflow-hidden">
            <div className="relative">
              <img
                src="/images/store-visit.jpg"
                alt="Noor Computers store"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="flex items-center gap-2 font-display text-lg font-bold">
                  <Store size={18} className="text-neon" /> Or visit our store
                </p>
                <p className="mt-1 text-sm text-white/75">{settings.address}</p>
                <p className="mt-1 text-sm text-white/75">{settings.hours}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 p-5">
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="btn-outline px-5 py-2.5 text-sm"
              >
                <Phone size={15} /> Call {settings.phone}
              </a>
              <a
                href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb"
                target="_blank"
                rel="noreferrer"
                className="btn-outline px-5 py-2.5 text-sm"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale / bulk */}
      <section className="container-x pb-4">
        <div className="perspective-1000 grid items-stretch gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="card-3d relative min-h-56 overflow-hidden rounded-3xl">
            <img src="/images/cat-business.jpg" alt="Bulk business laptops" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-5 font-display text-lg font-bold text-white">
              Bulk laptops, ek hi jagah
            </p>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-white md:p-8">
            <span className="eyebrow text-neon">Wholesale &amp; bulk</span>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Ek se zyada laptops sell karne hain?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Noor Computers wholesale mein bhi kaam karta hai. Office, school
              ya shop ke purane laptops ek saath sell karne hon, ya bulk mein
              laptops chahiye hon — WhatsApp par quantity aur models bata dein,
              hum check karke saaf price aur process bata denge.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Layers, t: "Bulk quantity", d: "Zyada laptops ek saath" },
                { icon: Building2, t: "Office / school", d: "Purana stock asaan sell" },
                { icon: Handshake, t: "Saaf deal", d: "Check ke baad clear price" },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <Icon size={20} className="text-neon" />
                  <p className="mt-2 text-sm font-bold">{t}</p>
                  <p className="mt-0.5 text-xs text-white/55">{d}</p>
                </div>
              ))}
            </div>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent("Hello Noor Computers, I want to sell laptops in bulk / wholesale. Please guide me.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-6 px-6 py-3 text-sm"
            >
              <MessageCircle size={15} /> Bulk ke liye WhatsApp karein
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container-x pt-0">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">Common questions</span>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Sell karne se pehle ke sawal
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

export default Sell;
