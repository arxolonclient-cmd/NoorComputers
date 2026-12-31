import { useState, type FormEvent } from "react";
import {
  Banknote,
  ClipboardCheck,
  Clock,
  Laptop,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Send,
  ShoppingCart,
  Truck,
  Wallet,
} from "lucide-react";
import { addMessage, getSettings } from "../api/store";
import { useToast } from "../store/toast";

const BUY_STEPS = [
  {
    icon: Laptop,
    title: "1. Laptop choose karein",
    text: "Website par Products mein laptops dekhein — har laptop ki ek saaf price likhi hai, koi discount ka mess nahi. Samajh na aye to WhatsApp par budget batayein, hum sahi laptop suggest karenge.",
  },
  {
    icon: ShoppingCart,
    title: "2. Order karein",
    text: "Pasand aye to Add to Cart karke order bhej dein, ya seedha WhatsApp par laptop ka naam bhej dein. Jo tareeqa easy lage, wahi use karein.",
  },
  {
    icon: ClipboardCheck,
    title: "3. Hum confirm karte hain",
    text: "Order milne par hum WhatsApp ya call par stock, final price aur delivery confirm karte hain. Sab kuch saaf batane ke baad hi aage badhte hain.",
  },
  {
    icon: PackageCheck,
    title: "4. Laptop mil jata hai",
    text: "Store se khud le jayein ya delivery karwayein. Laptop quality-tested hota hai aur warranty support ke saath milta hai.",
  },
];

const PAYMENT_OPTIONS = [
  {
    icon: Banknote,
    title: "Cash on Delivery",
    text: "Laptop aap ke paas pahunche, pehle dekh lein, phir cash dein. COD kin areas mein available hai aur delivery charges kitne hain, ye order ke waqt WhatsApp par confirm kar lein — hum saaf bata denge.",
  },
  {
    icon: Wallet,
    title: "UPI & online payment",
    text: "UPI apps (Google Pay, PhonePe, Paytm) aur doosre payment options order ke waqt confirm karein. Jo option aap ke liye easy ho, wahi use karein — details hum WhatsApp par bhej denge.",
  },
  {
    icon: Truck,
    title: "Delivery",
    text: "Mumbai mein delivery ki sahulat hai. Aap ka area, delivery time aur charges order confirm karte waqt saaf bata diye jate hain, taake baad mein koi surprise na ho.",
  },
];

const FAQS = [
  {
    q: "Cash on Delivery kaise kaam karta hai?",
    a: "Order confirm hone ke baad laptop aap ke address par bheja jata hai. Laptop milne par cash payment kar dein. COD areas aur delivery charges WhatsApp par pehle confirm kar lein.",
  },
  {
    q: "Payment ke aur kya options hain?",
    a: "Cash ke ilawa UPI aur online payment options order ke waqt confirm karein. Hum WhatsApp par details bhej denge, aap ko jo easy lage wahi choose karein.",
  },
  {
    q: "Delivery mein kitna time lagega?",
    a: "Delivery time aap ke area par depend karta hai. Order confirm karte waqt hum time aur charges dono saaf bata dete hain.",
  },
  {
    q: "Kya main store aa kar laptop dekh sakta hoon?",
    a: "Ji haan, ye sab se best hai. UGB 70, Phoenix Paragon Plaza, Kurla West, Mumbai — store subah 11 baje khulta hai. Laptop haath mein le kar check karein, phir decide karein.",
  },
  {
    q: "Warranty milti hai?",
    a: "Laptops warranty support ke saath milte hain. Apne model ki exact warranty duration shop se confirm kar lein, hum simple alfaz mein sab samjha denge.",
  },
];

export function Contact() {
  const settings = getSettings();
  const pushToast = useToast((s) => s.push);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    body: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (form.name.trim().length < 3) err.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      err.email = "Enter a valid email.";
    if (form.subject.trim().length < 3) err.subject = "Add a short subject.";
    if (form.body.trim().length < 10) err.body = "Tell us a bit more (min 10 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;

    addMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      subject: form.subject.trim(),
      body: form.body.trim(),
    });
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", body: "" });
    pushToast("Message sent! Our team will reply within one business day.", "success");
  };

  const infoCards = [
    { icon: Phone, label: "Call us", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: settings.whatsapp, href: `https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}` },
    { icon: MapPin, label: "Kurla store", value: "Phoenix Paragon Plaza, Gate No. 2, LBS Road, Kurla West", href: "https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb" },
    { icon: MapPin, label: "Mulund store", value: "Sant Jalaram Bappa Market, Mulund West" },
    { icon: Phone, label: "Inquiry", value: "+91 93245 59118", href: "tel:+919324559118" },
    { icon: Clock, label: "Opening hours", value: settings.hours },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-14 text-white md:py-20">
        <div className="container-x">
          <span className="eyebrow text-neon">Store</span>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
            Visit our stores in <span className="text-neon">Kurla &amp; Mulund, Mumbai.</span>
          </h1>
          <p className="mt-4 max-w-xl text-white/60">
            Sales · AMC · Rentals · Services — Dell, HP, Lenovo &amp; Apple MacBook, 100% tested &amp; certified like-new laptops starting ₹12,500 with free accessories &amp; gifts. Trusted by 10,000+ customers in Mumbai. Inquiry: +91 93245 59118 · WhatsApp: +91 84548 04048.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="badge bg-white/10 text-white">★ 4.9 on Google · 91 reviews</span>
            <span className="badge bg-white/10 text-white">{settings.hours}</span>
            <a
              href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb"
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-5 py-2.5 text-sm"
            >
              <MapPin size={15} /> Get Directions
            </a>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-light px-5 py-2.5 text-sm"
            >
              <MessageCircle size={15} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* How to buy */}
      <section className="section container-x pb-0">
        <span className="eyebrow">How to buy</span>
        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
          Laptop khareedna bohat easy hai
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUY_STEPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{text}</p>
            </div>
          ))}
        </div>

        {/* Payment & delivery */}
        <div className="mt-10">
          <span className="eyebrow">Payment & delivery</span>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Cash on Delivery aur payment options
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PAYMENT_OPTIONS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-neon">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/55">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink px-6 py-6 text-white md:px-8">
            <div>
              <h3 className="font-display text-xl font-bold">
                Order ya payment ka sawal hai?
              </h3>
              <p className="mt-1 max-w-lg text-sm text-white/60">
                WhatsApp par message karein — COD area, delivery charges aur
                payment option, sab saaf bata denge.
              </p>
            </div>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent("Hello Noor Computers, I want to buy a laptop. Please tell me about Cash on Delivery and payment options.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-6 py-3 text-sm"
            >
              <MessageCircle size={15} /> WhatsApp par poochein
            </a>
          </div>
        </div>
      </section>

      <section className="section container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={19} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-ink/45">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold">{value}</p>
                    </div>
                  </>
                );
                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="card flex items-center gap-3.5 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="card flex items-center gap-3.5 p-4">
                    {inner}
                  </div>
                );
              })}
            </div>

            <div className="card mt-4 overflow-hidden">
              <div className="relative">
                <img
                  src="/images/contact-store.jpg"
                  alt="Our store"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="flex items-center gap-2 text-sm font-bold">
                    <MapPin size={16} className="text-neon" /> Visit our outlet
                  </p>
                  <a href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb" target="_blank" rel="noreferrer" className="mt-1 block text-xs text-white/75 underline-offset-2 hover:underline">{settings.address} — Open in Google Maps</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-ink/8 bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="mt-1.5 text-sm text-ink/55">
              Fill this form and management will see your message in the
              dashboard instantly.
            </p>

            {sent && (
              <div className="mt-4 rounded-xl bg-success/10 px-4 py-3 text-sm font-semibold text-success">
                ✓ Message received — we'll get back to you soon. Send another below
                anytime.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="c-name">Name *</label>
                <input
                  id="c-name"
                  className="input"
                  value={form.name}
                  onChange={(e) => update("name")(e.target.value)}
                  placeholder="Your name"
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="c-email">Email *</label>
                <input
                  id="c-email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={(e) => update("email")(e.target.value)}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>
              <div>
                <label className="label" htmlFor="c-phone">Phone (optional)</label>
                <input
                  id="c-phone"
                  className="input"
                  value={form.phone}
                  onChange={(e) => update("phone")(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="label" htmlFor="c-subject">Subject *</label>
                <input
                  id="c-subject"
                  className="input"
                  value={form.subject}
                  onChange={(e) => update("subject")(e.target.value)}
                  placeholder="Laptop recommendation"
                />
                {errors.subject && <p className="field-error">{errors.subject}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="c-body">Message *</label>
                <textarea
                  id="c-body"
                  rows={5}
                  className="input resize-none"
                  value={form.body}
                  onChange={(e) => update("body")(e.target.value)}
                  placeholder="Tell us your budget and what you'll use the laptop for…"
                />
                {errors.body && <p className="field-error">{errors.body}</p>}
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary w-full py-3.5">
                  <Send size={16} /> Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container-x pt-0">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow">Common questions</span>
          <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
            Buying, COD aur delivery ke sawal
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

export default Contact;
