import { BadgeCheck, Handshake, Headset, Laptop, Monitor, Settings2 } from "lucide-react";

const WA = "https://wa.me/918454804048?text=";

const PLANS = [
  {
    kind: "Laptop rental",
    price: "₹1,150",
    per: "Per laptop",
    config: "Laptop configurations start from i5 processor",
    setup: ["Laptop", "Charger", "Mouse", "Carry bag"],
    Icon: Laptop,
    message: "Assalamualaikum, humari company ko corporate laptop rental chahiye (minimum 5 laptops). Rental ₹1,150 + GST per laptop se start hai, please plans aur total bata dein.",
  },
  {
    kind: "PC rental",
    price: "₹850",
    per: "Per PC",
    config: "PC configurations start from i5 processor",
    setup: ["CPU (PC)", "Monitor", "Keyboard", "Mouse", "Power cable"],
    Icon: Monitor,
    message: "Assalamualaikum, humari company ko corporate desktop/PC rental chahiye (minimum 5 PCs). Rental ₹850 + GST per PC se start hai, please plans aur total bata dein.",
  },
];

const BENEFITS = [
  { label: "Flexible rental plans", Icon: Handshake },
  { label: "Reliable performance", Icon: BadgeCheck },
  { label: "Onsite support (optional)", Icon: Settings2 },
  { label: "Best service in Mumbai", Icon: Headset },
];

export function RentalSection({ showPoster = false }: { showPoster?: boolean }) {
  return (
    <section className="mt-8" aria-label="Laptop and PC rental">
      <div className="overflow-hidden rounded-2xl bg-ink text-white">
        <div className="p-5 sm:p-7">
          <p className="text-[12px] font-bold uppercase tracking-widest text-accent-light">
            Corporate rental · Sales, service &amp; rental
          </p>
          <h2 className="mt-2 text-[26px] font-extrabold leading-tight sm:text-[32px]">
            Laptop &amp; PC rental
          </h2>
          <p className="mt-1 text-[14.5px] text-white/75">
            Laptops &amp; desktops on rent for corporate companies — minimum quantity 5,
            complete setup ke saath. Individual rental nahi, sirf companies ke liye.
          </p>
          <p className="nc-rental-min mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-[13.5px] font-extrabold text-ink">
            Minimum 5 laptops / PCs per company
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {PLANS.map(({ kind, price, per, config, setup, Icon, message }) => (
              <article key={kind} className="rounded-2xl bg-white p-5 text-ink">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[20px] font-extrabold uppercase leading-tight">{kind}</h3>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-accent-light">
                    <Icon size={24} />
                  </span>
                </div>
                <p className="mt-3 text-[13px] font-bold uppercase tracking-wide text-ink/55">
                  Rental start from
                </p>
                <p className="text-[38px] font-extrabold leading-none">
                  {price} <span className="text-[16px] font-bold text-accent-dark">+ GST</span>
                </p>
                <p className="mt-1 text-[14px] font-semibold text-ink/65">{per}</p>
                <p className="mt-3 rounded-xl bg-[#EEF2F7] px-3 py-2 text-[14px] font-bold">{config}</p>
                <p className="mt-4 text-[13px] font-bold uppercase tracking-wide text-accent-dark">
                  With complete setup
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {setup.map((item) => (
                    <li key={item} className="rounded-full border border-ink/15 px-3 py-1 text-[13px] font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={`${WA}${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex h-[52px] items-center justify-center rounded-xl bg-[#25D366] text-[15px] font-extrabold text-[#07351A]"
                >
                  WhatsApp par corporate rental poochhein
                </a>
              </article>
            ))}
          </div>

          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {BENEFITS.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2 text-[13.5px] font-bold">
                <Icon size={20} className="shrink-0 text-accent-light" /> {label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] font-semibold text-white/80">
            Call / WhatsApp: 84548 04048 · Noor Computer Sales and Service — your trusted IT partner
          </p>
        </div>
        {showPoster && (
          <img
            src="/images/rental-pc.jpg"
            alt="Noor Computer PC rental — ₹850 + GST per PC, complete setup"
            className="w-full object-cover"
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
}

export default RentalSection;
