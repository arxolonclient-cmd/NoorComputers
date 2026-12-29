import {
  BatteryCharging,
  Cpu,
  Keyboard,
  MemoryStick,
  MessageCircle,
  Monitor,
  Phone,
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
    </>
  );
}

export default Repair;
