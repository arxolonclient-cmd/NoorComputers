import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from "../components/SocialLogos";
import { getSettings } from "../api/store";

/**
 * Simple help pages in sample order, easy words, Noor data only.
 * About / Questions / Warranty & policies / Terms / Contact.
 */

function Shell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-mid">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>
        <p className="nc-eyebrow mt-5">{eyebrow}</p>
        <h1 className="nc-title mt-2">{title}</h1>
        <p className="nc-sub max-w-2xl">{intro}</p>
        {children}
      </div>
    </div>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-relaxed text-ink/72 first:mt-0">{children}</p>;
}

function BrowseButton() {
  return (
    <Link to="/shop" className="nc-btn-primary mt-6 w-full">
      Browse laptops
    </Link>
  );
}

export function AboutPage() {
  const settings = getSettings();
  const stats: Array<[string, string]> = [
    ["4.9★", "Google rating"],
    ["91", "Google reviews"],
    ["25", "Checks on every laptop"],
    ["1 year", "Warranty on hardware"],
  ];
  return (
    <Shell
      eyebrow="About us"
      title="About Noor Computers"
      intro="A laptop shop in Kurla, Mumbai. We sell quality-checked preowned and imported laptops at honest prices."
    >
      <img
        src="/images/about-store.jpg"
        alt="Noor Computers shop in Kurla, Mumbai"
        className="mt-6 h-[230px] w-full rounded-2xl border border-ink/10 object-cover sm:h-[340px]"
      />
      <section className="nc-card nc-card-pad mt-5">
        <P>
          Noor Computers sells HP, Dell and Lenovo laptops for study, office
          work, coding and daily use. Every laptop is quality-checked before
          it is sold.
        </P>
        <P>
          We explain the laptop, price and warranty in simple words, so you
          can choose without confusion.
        </P>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {stats.map(([value, label]) => (
          <div key={label} className="nc-card p-5 text-center">
            <p className="text-[26px] font-extrabold text-ink">{value}</p>
            <p className="mt-1 text-[13.5px] font-semibold text-ink/55">{label}</p>
          </div>
        ))}
      </div>

      <section className="nc-card nc-card-pad mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">How a laptop reaches you</h2>
        <ul className="mt-3 grid gap-2.5 text-[15px] leading-relaxed text-ink/72">
          <li>1. Sourced from offices replacing their laptops.</li>
          <li>2. 25-point hardware check: motherboard, display, keyboard, ports, hinges, speakers, camera, Wi-Fi and battery.</li>
          <li>3. RAM and SSD fitted to the size you choose, with licensed Windows ready.</li>
          <li>4. Photographed, priced and listed — then delivered across India in 6 to 7 days.</li>
        </ul>
        <P>
          After you buy: 1-year warranty on all hardware parts, free phone/video support, free pickup for major problems, and replacement if a fault cannot be fixed. Visit us at {settings.address}, or call and WhatsApp us on {settings.phone}.
        </P>
      </section>

      <div className="mt-6 grid gap-3">
        <Link to="/shop" className="nc-btn-primary w-full">
          Browse laptops
        </Link>
        <a
          href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb"
          target="_blank"
          rel="noreferrer"
          className="nc-btn-outline w-full"
        >
          Visit the shop
        </a>
      </div>
    </Shell>
  );
}

const FAQS: Array<[string, string]> = [
  [
    "How do I buy a laptop?",
    "Tap Buy now on any laptop, fill your name and phone number, and send. We will confirm stock, delivery and payment with you on WhatsApp.",
  ],
  [
    "Are the laptops checked?",
    "Yes. Every laptop passes a 25-point check before it is sold, with licensed Windows installed.",
  ],
  [
    "What warranty do I get?",
    "Yes — a 1-year full warranty on all hardware parts from delivery. Physical/liquid damage, outside repair, software issues and gradual battery loss are not covered.",
  ],
  [
    "Can I see the laptop before buying?",
    "Yes — free WhatsApp video call to see the exact laptop live, or visit Phoenix Paragon Plaza, Kurla West, Mumbai and test it yourself.",
  ],
  [
    "Which laptop is good for me?",
    "Tap “Help me choose” on the home page and answer 3 easy questions. Or call us on +91 84548 04048 and tell us your work and budget.",
  ],
  ["Do you deliver outside Mumbai?", "Yes, anywhere in India in 6 to 7 days. Free delivery on full payment; ₹890 delivery charge on cash on delivery."],
  ["I paid by UPI — why does the site not show it?", "UPI apps cannot tell a website a payment went through. Send the screenshot on WhatsApp and we confirm during shop hours."],
  [
    "How do I track my order?",
    "Tap the track icon at the top and type your order number or phone number. You can also see your orders in Profile.",
  ],
  [
    "Do I need an account to buy?",
    "No. You can buy as a guest. An account only helps you see your orders easily.",
  ],
  [
    "Is GST included in laptop prices?",
    "If you need a GST bill, 18% GST is charged extra on the laptop price. Please tell us before ordering so we can make your GST bill. Rental prices are also + GST.",
  ],
  [
    "How do I pay?",
    "If you need a GST bill, 18% GST is charged extra on the laptop price — please tell us before ordering. Cash on delivery: pay only the ₹890 delivery charge in advance and the checkout balance at your door. Full payment in advance: delivery is free. UPI screenshot on WhatsApp confirms payment.",
  ],
];

export function FaqPage() {
  return (
    <Shell
      eyebrow="Help"
      title="Questions people ask"
      intro="Simple answers about buying a laptop from Noor Computers."
    >
      <div className="mt-6 grid gap-3">
        {FAQS.map(([q, a], i) => (
          <details key={q} open={i === 0} className="nc-faq nc-card px-5 py-1">
            <summary className="flex min-h-[58px] cursor-pointer items-center justify-between gap-3 text-[15.5px] font-extrabold text-ink">
              {q}
              <ChevronDown size={19} className="nc-faq-chevron shrink-0 text-ink/45" />
            </summary>
            <p className="pb-5 text-[14.5px] leading-relaxed text-ink/65">{a}</p>
          </details>
        ))}
      </div>
      <div className="mt-7 text-center">
        <p className="text-[15px] font-semibold text-ink/65">Still have a question?</p>
        <a
          href="https://wa.me/918454804048?text=Hello%20Noor%20Computers%2C%20I%20have%20a%20question."
          target="_blank"
          rel="noreferrer"
          className="nc-btn-primary mt-3 w-full max-w-[320px] rounded-full"
        >
          Ask us
        </a>
      </div>
    </Shell>
  );
}

const POLICY_LINKS: Array<[string, string]> = [
  ["Warranty", "#warranty"],
  ["How to buy", "#how-to-buy"],
  ["Delivery & payment", "#delivery-payment"],
  ["Returns & refunds", "#returns-refunds"],
  ["Privacy", "#privacy"],
  ["Contact", "#policy-contact"],
];

export function WarrantyPage() {
  return (
    <Shell
      eyebrow="Help"
      title="Warranty & support"
      intro="What we check, what support you get, and how to reach us if you need help."
    >
      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Warranty and policy sections">
        {POLICY_LINKS.map(([label, href]) => (
          <a key={href} href={href} className="nc-chip">
            {label}
          </a>
        ))}
      </nav>

      <section id="warranty" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">Warranty</h2>
        <div className="mt-3 rounded-xl bg-[#fff4e0] p-4 text-[15px] font-semibold leading-relaxed text-ink">
          Every laptop has a 1-year warranty on all hardware parts, starting on the day it is delivered. Support, pickup, repair and return delivery are free during the warranty.
        </div>
        <P>
          Not covered: physical damage, liquid damage, repair or opening by anyone else, serial number removed/changed, viruses or software you installed, and gradual loss of battery backup. A battery that stops charging or working is covered.
        </P>
        <ol className="mt-5 grid gap-3">
          {[
            "Choose your laptop and tap Buy now.",
            "We confirm stock, delivery and payment on WhatsApp.",
            "Test the laptop during the testing period.",
            "Any problem? Call or WhatsApp us on +91 84548 04048.",
            "Bring the laptop to our Kurla shop and we will help you.",
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-3 rounded-2xl bg-[#EEF2F7] p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-[15px] font-extrabold text-ink">
                {i + 1}
              </span>
              <span className="text-[15px] font-semibold leading-relaxed text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="how-to-buy" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">How to buy</h2>
        <P>
          Tap Buy now, choose RAM/SSD and how to pay, fill your name, phone and address, and send the order. You do not need an account. Back up your files and remove passwords before sending a laptop for repair — repair can erase data.
        </P>
      </section>

      <section id="delivery-payment" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">Delivery & payment</h2>
        <P>
          Taxes: if you need a GST bill, 18% GST is charged extra on the laptop price. Please tell us before ordering so we can make your GST bill; any coupon discount is deducted first, then GST is charged on the balance. On COD, the ₹890 delivery advance is separate and the checkout balance is paid to the courier. We deliver anywhere in India in 6 to 7 days. Delivery is free on full payment and ₹890 on cash on delivery; you can also collect from the shop. If it has not arrived within 15 days of confirmation you may cancel for a full refund including ₹890. Check the parcel on arrival — if torn/wet/opened, photograph it and contact us at once; wrong or damaged laptops must be reported within 48 hours.
        </P>
      </section>

      <section id="returns-refunds" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">Returns & refunds</h2>
        <P>
          Cancel free any time before dispatch. Full refund including ₹890 if we cannot supply, it does not arrive within 15 days, or the wrong/damaged laptop arrives and you choose a refund. Refusing a good parcel keeps the ₹890 delivery charge. Change of mind after delivery is not refunded. Approved refunds are credited within 14 working days to your payment method (bank/UPI for cash orders).
        </P>
      </section>

      <section id="privacy" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">Privacy</h2>
        <P>
          We collect only what an order needs: name, phone, email and delivery address. Payment screenshots are used only to confirm payment. Details are shared only with the courier for your shipment; we do not sell your data. Ask on WhatsApp any time to delete your account and details.
        </P>
      </section>

      <section id="policy-contact" className="nc-card nc-card-pad mt-5 scroll-mt-5">
        <h2 className="text-[20px] font-extrabold text-ink">Contact for support</h2>
        <P>Call or WhatsApp Noor Computers on +91 84548 04048, or visit the shop in Kurla, Mumbai.</P>
        <Link to="/contact" className="nc-btn-outline mt-4 w-full sm:w-auto">
          Contact us
        </Link>
      </section>
      <BrowseButton />
    </Shell>
  );
}

export function TermsPage() {
  return (
    <Shell
      eyebrow="Help"
      title="Terms of sale"
      intro="Simple terms for orders placed on the Noor Computers website."
    >
      <section className="nc-card nc-card-pad mt-6">
        <h2 className="text-[19px] font-extrabold text-ink">Orders</h2>
        <P>
          Sending an order on this website is an enquiry. The shop confirms
          stock, delivery and payment on WhatsApp before the order is final.
        </P>
        <h2 className="mt-6 text-[19px] font-extrabold text-ink">Prices</h2>
        <P>
          Laptop prices are shown in ₹ on the website. If you need a GST
          bill, 18% GST is charged extra on the laptop price — please tell
          us before ordering so we can make your GST bill. Confirm the
          final price and stock with the shop on WhatsApp.
        </P>
        <h2 className="mt-6 text-[19px] font-extrabold text-ink">Warranty</h2>
        <P>
          Laptops come with a 1-year warranty on all hardware parts from delivery, with free support, pickup, repair and return delivery during warranty.
        </P>
        <h2 className="mt-6 text-[19px] font-extrabold text-ink">Your details</h2>
        <P>
          Please give a correct name, phone number and address so the shop can
          contact you about your order.
        </P>
      </section>
      <BrowseButton />
    </Shell>
  );
}

export function ContactPage() {
  const settings = getSettings();
  const cards = [
    {
      label: "Call us",
      value: settings.phone,
      href: `tel:${settings.phone.replace(/\s/g, "")}`,
      logo: (
        <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-ink text-white">
          <Phone size={20} />
        </span>
      ),
      external: false,
    },
    {
      label: "WhatsApp us",
      value: settings.phone,
      href: "https://wa.me/918454804048",
      logo: <WhatsAppLogo className="h-[42px] w-[42px]" />,
      external: true,
    },
    {
      label: "Instagram",
      value: "@noorcomputers",
      href: "https://www.instagram.com/noorcomputers",
      logo: <InstagramLogo className="h-[42px] w-[42px]" />,
      external: true,
    },
    {
      label: "Facebook",
      value: "Noor Computers",
      href: "https://www.facebook.com/share/1AADx6Vepx/",
      logo: <FacebookLogo className="h-[42px] w-[42px]" />,
      external: true,
    },
  ];
  return (
    <Shell
      eyebrow="Contact"
      title="Contact us"
      intro="Call us, WhatsApp us, or visit the shop. We reply in simple words."
    >
      <div className="mt-6 grid gap-3">
        {cards.map(({ label, value, href, logo, external }) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="nc-card flex min-h-[72px] items-center gap-3 px-4 py-3"
          >
            <span className="shrink-0">{logo}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15.5px] font-extrabold text-ink">{label}</span>
              <span className="block truncate text-[14px] text-ink/58">{value}</span>
            </span>
            <ChevronRight size={19} className="shrink-0 text-ink/35" />
          </a>
        ))}

        <a
          href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb"
          target="_blank"
          rel="noreferrer"
          className="nc-card flex min-h-[72px] items-center gap-3 px-4 py-3"
        >
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-[#EEF2F7] text-ink">
            <MapPin size={20} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15.5px] font-extrabold text-ink">Visit the shop</span>
            <span className="block text-[14px] leading-relaxed text-ink/58">{settings.address}</span>
            <span className="mt-1 flex items-center gap-1.5 text-[13.5px] font-semibold text-ink/58">
              <Clock size={14} /> Opens 11 AM. Call to confirm closing time.
            </span>
          </span>
          <ChevronRight size={19} className="shrink-0 text-ink/35" />
        </a>
      </div>

      <img
        src="/images/about-store.jpg"
        alt="Noor Computers shop in Kurla, Mumbai"
        className="mt-5 h-[220px] w-full rounded-2xl border border-ink/10 object-cover sm:h-[300px]"
      />
      <BrowseButton />
    </Shell>
  );
}
