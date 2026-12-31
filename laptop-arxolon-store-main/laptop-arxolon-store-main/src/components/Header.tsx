import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Briefcase,
  ChevronRight,
  Code2,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Info,
  Laptop,
  Lock,
  Menu,
  PackageSearch,
  Phone,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";
import { cartCount, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { useToast } from "../store/toast";
import { useWishlist } from "../store/wishlist";
import { getSettings, isAdminUnlocked, listProducts, unlockAdmin } from "../api/store";
import { formatPrice, salePriceOf } from "../lib/format";
import { getOfferInfo, offerShortLine } from "../lib/offers";

const DEFAULT_TICKER = [
  "1-year warranty on all hardware parts",
  "100% tested & certified · like-new laptops from ₹12,500",
  "Sales · AMC · Rentals · Services",
  "Dell · HP · Lenovo · Apple MacBook",
  "Trusted by 10,000+ customers in Mumbai",
  "Inquiry: +91 93245 59118",
  "Cash on delivery across India",
  "Free pick and drop if it needs repair",
  "Rated 4.9★ by customers on Google",
  "Call or WhatsApp: +91 84548 04048",
];

/* Snowflakes that fall only inside the navy ticker strip.
   Deterministic positions/sizes so the strip never jumps. */
const TICKER_SNOW = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 2 + ((i * 7) % 3),
  delay: `${-((i * 13) % 40) / 10}s`,
  duration: `${3.2 + ((i * 11) % 24) / 10}s`,
  drift: `${((i * 17) % 13) - 6}px`,
  opacity: 0.45 + ((i * 5) % 5) / 10,
}));

const MENU = [
  { label: "Home", to: "/", Icon: Home },
  { label: "All laptops", to: "/shop", Icon: Laptop },
  { label: "Student laptops", to: "/shop?use=student", Icon: GraduationCap },
  { label: "Office laptops", to: "/shop?use=office", Icon: Briefcase },
  { label: "Coding & programming", to: "/shop?use=coding", Icon: Code2 },
  { label: "Wishlist", to: "/wishlist", Icon: Heart },
  { label: "Your orders", to: "/orders", Icon: PackageSearch },
  { label: "About Noor Computers", to: "/about", Icon: Info },
  { label: "Questions people ask", to: "/faq", Icon: HelpCircle },
  { label: "Laptop & PC rental", to: "/rental", Icon: Laptop },
  { label: "Warranty & support", to: "/warranty", Icon: ShieldCheck },
  { label: "Contact us", to: "/contact", Icon: Phone },
];

export function Header() {
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const wishCount = useWishlist((s) => s.ids.length);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const menuOpen = useUI((s) => s.mobileMenuOpen);
  const setMenuOpen = useUI((s) => s.setMobileMenuOpen);
  const setTrackOpen = useUI((s) => s.setTrackOpen);
  const pushToast = useToast((s) => s.push);

  const [query, setQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);

  // Management entry — same unlock behaviour and /admin destination as before.
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const tickerMessages = (getSettings().tickerText ?? "")
    .split("|")
    .map((m) => m.trim())
    .filter(Boolean);
  const offer = getOfferInfo();
  const baseTicker = tickerMessages.length > 0 ? tickerMessages : DEFAULT_TICKER;
  const ticker = offer.enabled
    ? [
        offerShortLine(offer),
        ...baseTicker,
      ]
    : baseTicker;


  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return listProducts()
      .filter((p) =>
        [p.name, p.brand, p.category, p.specs.cpu ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchFocus(false);
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
  };

  const goAdmin = () => {
    setAdminOpen(false);
    setAdminPassword("");
    setAdminError("");
    setMenuOpen(false);
    navigate("/admin");
  };

  const openManage = () => {
    if (isAdminUnlocked()) return goAdmin();
    setMenuOpen(false);
    setAdminOpen(true);
  };

  const handleUnlock = () => {
    if (isAdminUnlocked()) return goAdmin();
    if (unlockAdmin(adminPassword)) {
      pushToast("Welcome to the Noor Computers management dashboard.", "success");
      goAdmin();
    } else {
      setAdminError("Incorrect management password.");
    }
  };

  return (
    <>
      <header className="nc-header-blue relative z-40 pb-3 text-white sm:pb-0">
        {/* Navy announcement ticker — snow falls only inside this strip */}
        <div className="nc-ticker-strip relative flex h-9 items-center overflow-hidden">
          <span className="nc-ticker-snow" aria-hidden="true">
            {TICKER_SNOW.map((flake, i) => (
              <span
                key={i}
                className="nc-snowflake"
                style={
                  {
                    left: flake.left,
                    width: flake.size,
                    height: flake.size,
                    animationDelay: flake.delay,
                    animationDuration: flake.duration,
                    opacity: flake.opacity,
                    "--nc-snow-drift": flake.drift,
                  } as CSSProperties
                }
              />
            ))}
          </span>
          {/* Continuous horizontal marquee (sample style); snow stays in strip */}
          <div className="nc-marquee relative z-10 flex whitespace-nowrap" aria-label={ticker.join(". ")}>
            {[0, 1].map((copy) => (
              <span key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {ticker.map((msg, i) => (
                  <span
                    key={i}
                    className="flex items-center text-[12px] font-semibold text-white [text-shadow:0_1px_3px_rgba(3,24,53,0.9)]"
                  >
                    <span className="px-5">{msg}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Main row — white rounded pill on mobile (sample), blue bar on desktop */}
        <div className="mx-auto w-full max-w-7xl px-3 pt-3 sm:px-6 sm:pt-0 lg:px-8">
        <div className="flex h-[60px] items-center gap-0.5 rounded-full bg-white px-2 text-ink shadow-[0_6px_24px_rgba(3,24,53,0.25)] sm:h-16 sm:gap-2 sm:rounded-none sm:bg-transparent sm:px-0 sm:text-white sm:shadow-none">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="grid h-11 w-10 shrink-0 place-items-center rounded-full text-ink hover:bg-ink/5 sm:w-11 sm:rounded-xl sm:text-white sm:hover:bg-white/15"
          >
            <Menu size={24} />
          </button>
          <Link to="/" aria-label="Noor Computers home" className="shrink-0">
            <img
              src="/images/noor-logo.png"
              alt="Noor Computers"
              className="h-9 w-auto max-w-[72px] rounded-lg bg-white object-contain sm:h-11 sm:max-w-[150px] sm:px-1.5 sm:py-1"
            />
          </Link>
          <span className="mx-1 h-8 w-px shrink-0 bg-ink/15 sm:hidden" aria-hidden />
          {/* Search inside the pill (mobile, sample style) */}
          <form onSubmit={submitSearch} className="relative min-w-0 flex-1 sm:hidden">
            <Search size={19} className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-ink/70" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => window.setTimeout(() => setSearchFocus(false), 150)}
              placeholder="Search"
              aria-label="Search laptops"
              className="h-11 w-full min-w-0 bg-transparent pl-7 pr-1 text-[16px] font-semibold text-ink outline-none placeholder:text-ink/70"
            />
            {searchFocus && suggestions.length > 0 && (
              <div className="absolute -left-16 right-0 top-[54px] z-50 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl">
                {suggestions.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="flex items-center gap-3 border-b border-ink/5 px-3 py-2.5 last:border-0 hover:bg-[#F6F7FA]"
                  >
                    <img src={p.image} alt="" className="h-11 w-14 shrink-0 rounded-lg bg-[#EEF2F7] object-contain p-1" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold text-ink">{p.name}</span>
                      <span className="block text-[13px] font-bold text-accent-dark">
                        {formatPrice(salePriceOf(p.price, p.discount))} + 18% GST
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </form>

          <nav className="mx-4 hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Main">
            {[["All laptops","/shop"],["Dell","/shop?brand=Dell"],["HP","/shop?brand=HP"],["Under ₹25,000","/shop?max=25000"],["Under ₹30,000","/shop?max=30000"],["Core i7","/shop?cpu=Core%20i7"],["12th Gen","/shop?q=12th"],["Touchscreen","/shop?q=touch"],["Students","/shop?use=student"],["Rental","/rental"],["Warranty","/warranty"],["Contact","/contact"]].map(([label, to]) => (
              <Link
                key={label}
                to={to}
                className="whitespace-nowrap rounded-lg px-1.5 py-2 text-[12.5px] font-semibold text-white/90 hover:bg-white/15 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1"><Link to="/orders" className="hidden whitespace-nowrap px-2 text-[13px] font-semibold text-white/90 xl:block">Your orders</Link><Link to="/profile" className="hidden px-2 text-[13px] font-semibold text-white/90 xl:block">Profile</Link>
            <button
              type="button"
              aria-label="Track your order"
              onClick={() => setTrackOpen(true)}
              className="grid h-11 w-10 shrink-0 place-items-center rounded-full text-ink hover:bg-ink/5 sm:w-11 sm:rounded-xl sm:text-white sm:hover:bg-white/15"
            >
              <Truck size={23} />
            </button>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative grid h-11 w-10 shrink-0 place-items-center rounded-full text-ink hover:bg-ink/5 sm:w-11 sm:rounded-xl sm:text-white sm:hover:bg-white/15"
            >
              <Heart size={23} />
              {wishCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label="Open cart"
              onClick={() => setCartOpen(true)}
              className="relative grid h-11 w-10 shrink-0 place-items-center rounded-full text-ink hover:bg-ink/5 sm:w-11 sm:rounded-xl sm:text-white sm:hover:bg-white/15"
            >
              <ShoppingCart size={23} />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
        </div>

        {/* Search row (desktop; mobile search lives in the pill) */}
        <div className="mx-auto hidden w-full max-w-7xl px-4 pb-3 sm:block sm:px-6 lg:px-8">
          <form onSubmit={submitSearch} className="relative">
            <Search
              size={19}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => window.setTimeout(() => setSearchFocus(false), 150)}
              placeholder="Search laptops"
              aria-label="Search laptops"
              className="h-12 w-full rounded-xl border border-white/30 bg-white pl-11 pr-4 text-[15px] text-ink outline-none placeholder:text-ink/45 focus:border-accent"
            />
            {searchFocus && suggestions.length > 0 && (
              <div className="absolute inset-x-0 top-[52px] z-50 overflow-hidden rounded-xl border border-ink/10 bg-white shadow-xl">
                {suggestions.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    className="flex items-center gap-3 border-b border-ink/5 px-3 py-2.5 last:border-0 hover:bg-[#F6F7FA]"
                  >
                    <img src={p.image} alt="" className="h-11 w-14 shrink-0 rounded-lg bg-[#EEF2F7] object-contain p-1" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-semibold text-ink">{p.name}</span>
                      <span className="block text-[13px] font-bold text-accent-dark">
                        {formatPrice(salePriceOf(p.price, p.discount))} + 18% GST
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </form>
          <div className="hidden items-center justify-between border-t border-white/15 pt-2 text-[12.5px] font-semibold text-white/85 lg:flex"><span>25-point checked · 1-year warranty · Cash on delivery</span><button type="button" onClick={() => setTrackOpen(true)} className="font-bold text-accent-light">Track your parcel</button></div>
        </div>
      </header>

      {/* Menu bottom sheet */}
      {menuOpen && (
        <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-ink/50"
          />
          <div className="nc-sheet absolute inset-x-0 bottom-0 mx-auto max-h-[88dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white px-4 pb-6 pt-2 shadow-2xl">
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-ink/15" />
            <div className="flex items-center justify-between py-1">
              <p className="text-[17px] font-bold text-ink">Menu</p>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-[#EEF2F7] text-ink"
              >
                <X size={20} />
              </button>
            </div>
            <nav aria-label="Menu">
              {MENU.map(({ label, to, Icon }) => (
                <Link
                  key={label}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-16 items-center gap-3 border-b border-ink/5"
                >
                  <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-[#EEF2F7] text-ink">
                    <Icon size={20} />
                  </span>
                  <span className="flex-1 text-[16px] font-bold text-ink">{label}</span>
                  <ChevronRight size={19} className="text-ink/35" />
                </Link>
              ))}
              <button
                type="button"
                onClick={openManage}
                className="mt-3 flex h-16 w-full items-center gap-3 rounded-2xl border border-ink/10 px-2 text-left"
              >
                <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-ink text-white">
                  <Lock size={19} />
                </span>
                <span className="flex-1 text-[16px] font-bold text-ink">Manage</span>
                <ChevronRight size={19} className="text-ink/35" />
              </button>
            </nav>
            <p className="mt-4 text-center text-[13px] text-ink/55">
              Noor Computers · Kurla, Mumbai · +91 84548 04048
            </p>
          </div>
        </div>
      )}

      {/* Management password modal — existing unlock behaviour preserved */}
      {adminOpen && (
        <div className="fixed inset-0 z-[110] grid place-items-center px-4" role="dialog" aria-modal="true" aria-label="Management access">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setAdminOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <form
            className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              handleUnlock();
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[18px] font-bold text-ink">Management Access</p>
                <p className="mt-1 text-[13px] text-ink/55">Enter the management password to continue.</p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAdminOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-[#EEF2F7] text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <label className="mt-5 block text-[13px] font-bold text-ink" htmlFor="nc-admin-password">
              Password
            </label>
            <input
              id="nc-admin-password"
              type="password"
              autoComplete="current-password"
              value={adminPassword}
              onChange={(e) => {
                setAdminPassword(e.target.value);
                setAdminError("");
              }}
              className="mt-1.5 h-12 w-full rounded-xl border border-ink/15 px-4 text-[15px] outline-none focus:border-accent"
              autoFocus
            />
            {adminError && <p className="mt-2 text-[13px] font-semibold text-red-600">{adminError}</p>}
            <button
              type="submit"
              className="mt-5 h-12 w-full rounded-xl bg-ink text-[15px] font-bold text-white hover:bg-ink-700"
            >
              Open Manage
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Header;
