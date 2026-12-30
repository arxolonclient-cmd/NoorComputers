import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from "./SocialLogos";
import { getSettings } from "../api/store";

const SOCIAL_LINKS = [
  { Logo: InstagramLogo, short: "Instagram", label: "Instagram — @noorcomputers", href: "https://www.instagram.com/noorcomputers" },
  { Logo: FacebookLogo, short: "Facebook", label: "Facebook — Noor Computers", href: "https://www.facebook.com/share/1AADx6Vepx/" },
  { Logo: WhatsAppLogo, short: "WhatsApp", label: "WhatsApp — +91 84548 04048", href: "https://wa.me/918454804048" },
] as const;

const SHOP_LINKS: Array<[string, string]> = [
  ["All laptops", "/shop"],
  ["Student laptops", "/shop?use=student"],
  ["Office laptops", "/shop?use=office"],
  ["Coding & programming", "/shop?use=coding"],
  ["Wishlist", "/wishlist"],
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

export function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-10 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-block rounded-xl bg-white px-3 py-2">
              <img src="/images/noor-logo.png" alt="Noor Computers" className="h-10 w-auto max-w-[150px] object-contain" />
            </span>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed">
              Noor Computers sells quality-checked preowned laptops in Kurla,
              Mumbai, at honest prices.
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
  );
}

export default Footer;
