import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { FacebookLogo, InstagramLogo, WhatsAppLogo, YouTubeLogo } from "./SocialLogos";
import { getSettings } from "../api/store";

const SOCIAL_LINKS = [
  { Logo: InstagramLogo, short: "Instagram", label: "Instagram — @noorcomputers", href: "https://www.instagram.com/noorcomputers" },
  { Logo: FacebookLogo, short: "Facebook", label: "Facebook — Noor Computers", href: "https://www.facebook.com/share/1AADx6Vepx/" },
  { Logo: WhatsAppLogo, short: "WhatsApp", label: "WhatsApp — +91 84548 04048", href: "https://wa.me/918454804048" },
  { Logo: YouTubeLogo, short: "YouTube", label: "YouTube — @noor_computers", href: "https://youtube.com/@noor_computers" },
] as const;

const SHOP_LINKS: Array<[string, string]> = [
  ["All laptops", "/shop"],
  ["Student laptops", "/shop?use=student"],
  ["Office laptops", "/shop?use=office"],
  ["Coding & programming", "/shop?use=coding"],
  ["Wishlist", "/wishlist"],
  ["Laptop & PC rental", "/rental"],
];

const HELP_LINKS: Array<[string, string]> = [
  ["Your orders", "/orders"],
  ["Questions people ask", "/faq"],
  ["Warranty & support", "/warranty"],
  ["Policies", "/policies"],
  ["Terms of sale", "/terms"],
  ["About Noor Computers", "/about"],
  ["Contact us", "/contact"],
];


/** Animated trees scene above the footer — green trees like the sample. */
function TreesScene() {
  const tree = (x: number, h: number, tone: string, delay: string, key: string) => (
    <g key={key} className="nc-tree-sway" style={{ animationDelay: delay }}>
      <rect x={x - 3} y={150 - h * 0.28} width="6" height={h * 0.3} rx="2" fill="#5b3a1e" />
      <path d={`M ${x} ${150 - h} L ${x + h * 0.34} ${150 - h * 0.42} L ${x - h * 0.34} ${150 - h * 0.42} Z`} fill={tone} />
      <path d={`M ${x} ${150 - h * 0.82} L ${x + h * 0.42} ${150 - h * 0.2} L ${x - h * 0.42} ${150 - h * 0.2} Z`} fill={tone} opacity="0.88" />
    </g>
  );
  return (
    <div className="bg-[#F6F7FA]" aria-hidden>
      <svg className="nc-trees" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice" role="presentation">
        <circle className="nc-sun-pulse" cx="1055" cy="42" r="26" fill="#FDA739" />
        <g className="nc-cloud-drift" fill="#ffffff" opacity="0.9">
          <ellipse cx="180" cy="38" rx="52" ry="15" />
          <ellipse cx="215" cy="28" rx="36" ry="13" />
          <ellipse cx="760" cy="30" rx="44" ry="12" />
          <ellipse cx="790" cy="22" rx="28" ry="10" />
        </g>
        <g className="nc-bird" stroke="#08214A" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.65">
          <path d="M 430 44 q 7 -7 14 0 q 7 -7 14 0" />
          <path d="M 478 60 q 6 -6 12 0 q 6 -6 12 0" />
        </g>
        <path d="M0 160 L0 128 Q 260 96 520 122 T 1200 118 L1200 160 Z" fill="#2e7d32" opacity="0.18" />
        <path d="M0 160 L0 140 Q 320 114 640 134 T 1200 132 L1200 160 Z" fill="#1b5e20" />
        {tree(70, 92, "#1b5e20", "0s", "t1")}
        {tree(150, 66, "#43a047", "0.5s", "t2")}
        {tree(240, 104, "#2e7d32", "1s", "t3")}
        {tree(345, 58, "#66bb6a", "0.3s", "t4")}
        {tree(455, 84, "#388e3c", "0.8s", "t5")}
        {tree(565, 62, "#81c784", "1.2s", "t6")}
        {tree(675, 98, "#1b5e20", "0.2s", "t7")}
        {tree(785, 56, "#43a047", "0.7s", "t8")}
        {tree(890, 88, "#2e7d32", "1.1s", "t9")}
        {tree(995, 64, "#66bb6a", "0.4s", "t10")}
        {tree(1105, 100, "#14532d", "0.9s", "t11")}
      </svg>
    </div>
  );
}

export function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();
  return (
    <>
    <TreesScene />
    <footer className="bg-ink text-white/75">
      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-10 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-block rounded-xl bg-white px-3 py-2">
              <img src="/images/noor-logo.png" alt="Noor Computers" className="h-10 w-auto max-w-[150px] object-contain" />
            </span>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed">
              Sales · AMC · Rentals · Services. Dell, HP, Lenovo & Apple MacBook — 100% tested & certified, like-new laptops starting ₹12,500 with free accessories & gifts. Trusted by 10,000+ customers in Mumbai.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map(({ Logo, label, href, short }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-[13.5px] font-bold text-white transition hover:bg-white/20"
                  aria-label={label}
                  title={label}
                >
                  <Logo className="h-8 w-8 shrink-0" />
                  {short}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-white">Shop</h4>
            <ul className="space-y-2.5 text-[14px]">
              {SHOP_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-white">Help</h4>
            <ul className="space-y-2.5 text-[14px]">
              {HELP_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-white">Contact</h4>
            <ul className="space-y-3 text-[14px]">
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-light" />
                <a
                  href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {settings.address}
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-light" />
                <span><strong className="text-white">Mulund store:</strong> Sant Jalaram Bappa Market, Mulund West, Mumbai</span>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-accent-light" />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <WhatsAppLogo className="h-5 w-5 shrink-0" />
                <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="hover:text-white">
                  WhatsApp us
                </a>
              </li>
              <li className="flex gap-2.5">
                <Phone size={16} className="mt-0.5 shrink-0 text-accent-light" />
                <a href="tel:+919324559118" className="hover:text-white">Inquiry: +91 93245 59118</a>
              </li>
              <li className="flex gap-2.5">
                <YouTubeLogo className="h-5 w-5 shrink-0" />
                <a href="https://youtube.com/@noor_computers" target="_blank" rel="noreferrer" className="hover:text-white">YouTube @noor_computers</a>
              </li>
              <li className="font-semibold text-white/85">Open 11:00 am – 9:00 pm · All days</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[12px] md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <p>© {year} {settings.storeName}. All rights reserved.</p>
            <p className="text-white/50">
              Powered by{" "}
              <a
                href="https://www.arxolontechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white/70 underline-offset-2 hover:text-white hover:underline"
              >
                Arxolon Technologies
              </a>
            </p>
          </div>
          <p className="font-semibold text-white/70">★ 4.9 on Google (91 reviews)</p>
        </div>
      </div>
    </footer>
    </>
  );
}

export default Footer;
