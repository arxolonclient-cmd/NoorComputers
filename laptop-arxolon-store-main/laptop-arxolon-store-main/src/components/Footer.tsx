import { Link } from "react-router-dom";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { getSettings } from "../api/store";

/* Real brand logos (colourful), linking straight to the shop pages. */
function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-11 w-11" aria-hidden>
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="35%" stopColor="#fa7e1e" />
          <stop offset="65%" stopColor="#d62976" />
          <stop offset="100%" stopColor="#962fbf" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#ig-grad)" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.3" fill="#fff" />
    </svg>
  );
}
function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-11 w-11" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path fill="#fff" d="M15.6 21v-6.9h2.3l.35-2.7h-2.65V9.7c0-.78.22-1.3 1.34-1.3h1.43V5.95c-.25-.03-1.1-.11-2.08-.11-2.06 0-3.47 1.26-3.47 3.56v1.99H10.5v2.7h2.32V21h2.78z" />
    </svg>
  );
}
function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-11 w-11" aria-hidden>
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path fill="#fff" transform="translate(4.5 4.5) scale(0.72)" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.9 27l5.3-1.4c1.8 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4c-1-1.6-1.5-3.4-1.5-5.3C6 9.6 10.5 5.1 16 5.1s10 4.5 10 9.8-4.5 9.9-10 9.9zm5.5-7.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" />
    </svg>
  );
}
const SOCIAL_LINKS = [
  { Logo: InstagramLogo, label: "Instagram — @noorcomputers", href: "https://www.instagram.com/noorcomputers" },
  { Logo: FacebookLogo, label: "Facebook — Noor Computers", href: "https://www.facebook.com/share/1AADx6Vepx/" },
  { Logo: WhatsAppLogo, label: "WhatsApp — +91 84548 04048", href: "https://wa.me/918454804048" },
] as const;

export function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x pb-24 pt-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Noor Computers is Mumbai&apos;s trusted destination for premium refurbished
              &amp; imported laptops — quality-tested machines with warranty, genuine
              accessories and honest prices.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SOCIAL_LINKS.map(({ Logo, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  className="grid h-11 w-11 place-items-center transition hover:-translate-y-0.5"
                  aria-label={label} title={label}>
                  <Logo />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[["Home", "/"], ["Products", "/shop"], ["Sell", "/sell"], ["Repair", "/repair"], ["Company", "/about"], ["Contact", "/contact"], ["Track Order", "/orders"]].map(([label, to]) => (
                <li key={label}><Link to={to} className="transition hover:text-neon">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              {[["Business Laptops", "/shop?category=Business"], ["Premium Laptops", "/shop?category=Premium"], ["Workstations", "/shop?category=Workstation"]].map(([label, to]) => (
                <li key={label}><Link to={to} className="transition hover:text-neon">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-neon" />
                <a href="https://maps.app.goo.gl/3jyobBpFSAafdRf39?g_st=awb" target="_blank" rel="noreferrer" className="transition hover:text-white">{settings.address}</a>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-neon" />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="transition hover:text-white">{settings.phone}</a>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={16} className="mt-0.5 shrink-0 text-neon" />
                <a href="https://wa.me/918454804048" target="_blank" rel="noreferrer" className="transition hover:text-white">WhatsApp us</a>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-neon" />
                {settings.hours}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs md:flex-row">
          <div className="flex flex-col items-center gap-1.5 md:items-start">
            <p>© {year} {settings.storeName}. All rights reserved.</p>
            <p className="text-white/50">
              Powered by{" "}
              <a
                href="https://www.arxolontechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white/70 underline-offset-2 transition hover:text-neon hover:underline"
              >
                Arxolon Technologies
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="badge border border-white/15 text-white/70">★ 4.9 on Google (91 reviews)</span>
            <span className="badge border border-white/15 text-white/70">Quality-Tested Laptops</span>
            <span className="badge border border-white/15 text-white/70">Warranty Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
