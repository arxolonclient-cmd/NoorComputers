import { useState, type FormEvent } from "react";
import { BadgeIndianRupee, ClipboardCheck, MessageCircle, Phone, Store } from "lucide-react";
import { getSettings } from "../api/store";

const CONDITIONS = ["Working perfectly", "Working, some wear", "Battery / screen issue", "Not working"];

const STEPS = [
  {
    icon: ClipboardCheck,
    title: "1. Tell us about your laptop",
    text: "Fill the simple form below — brand, model and condition. It takes one minute.",
  },
  {
    icon: MessageCircle,
    title: "2. Send on WhatsApp",
    text: "Your details open in WhatsApp. Just press send, no account needed.",
  },
  {
    icon: BadgeIndianRupee,
    title: "3. Get the best price",
    text: "We check your laptop and tell you our best price. No pressure to sell.",
  },
];

export function Sell() {
  const settings = getSettings();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    condition: CONDITIONS[0],
    details: "",
  });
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

    const lines = [
      "Hello Noor Computers, I want to sell my laptop.",
      "",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Brand: ${form.brand.trim()}`,
      `Model: ${form.model.trim()}`,
      `Condition: ${form.condition}`,
    ];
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
      <section className="bg-ink py-14 text-white md:py-20">
        <div className="container-x">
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
        <div className="grid gap-4 md:grid-cols-3">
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
                  <MessageCircle size={16} /> Send on WhatsApp
                </button>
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
    </>
  );
}

export default Sell;
