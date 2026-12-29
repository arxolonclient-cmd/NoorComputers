import { Link } from "react-router-dom";
import { Clock, Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { getSettings } from "../api/store";

const SOCIAL_LINKS = [
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/noorcomputers" },
  { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/share/1AADx6Vepx/" },
  { Icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/918454804048" },
] as const;

export function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-white/70">
      <div className="container-x py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Noor Computers is Mumbai&apos;s trusted destination for premium refurbished
              &amp; imported laptops — quality-tested machines with warranty, genuine
              accessories and honest prices.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-neon hover:bg-neon hover:text-ink"
                  aria-label={label}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[["Home", "/"], ["All Laptops", "/shop"], ["Track Order", "/orders"], ["My Orders", "/orders"], ["About Us", "/about"], ["Contact", "/contact"]].map(([label, to]) => (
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
          <p>© {year} {settings.storeName}. All rights reserved.</p>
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
