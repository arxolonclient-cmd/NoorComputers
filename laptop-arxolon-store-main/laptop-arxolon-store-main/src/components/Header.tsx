import { useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  KeyRound,
  Lock,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { cartCount, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";
import { isAdminUnlocked, unlockAdmin } from "../api/store";
import { cx } from "../lib/format";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/shop" },
  { label: "Sell", to: "/sell" },
  { label: "Repair", to: "/repair" },
  { label: "Company", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const mobileMenuOpen = useUI((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useUI((s) => s.setMobileMenuOpen);
  const user = useAuth((s) => s.user);
  const pushToast = useToast((s) => s.push);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // Management modal state
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    if (to === "/shop")
      return location.pathname === "/shop" || location.pathname.startsWith("/product/");
    if (to === "/contact")
      return location.pathname === "/store" || location.pathname === "/contact";
    return location.pathname === to;
  };

  const goAdmin = () => {
    setAdminOpen(false);
    setAdminPassword("");
    setAdminError("");
    setMobileMenuOpen(false);
    navigate("/admin");
  };

  const openManage = () => {
    if (isAdminUnlocked()) return goAdmin();
    setMobileMenuOpen(false);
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
      <header className="sticky top-0 z-40">
        {/* Main bar — sticky with transparent blur */}
        <div className="border-b border-ink/10 bg-white/80 shadow-[0_8px_30px_rgba(8,33,74,0.08)] backdrop-blur-xl">
          <div className="container-x flex h-16 min-w-0 items-center gap-2 px-3 min-[400px]:gap-3 min-[400px]:px-4 sm:px-6 md:h-[72px] md:gap-6 lg:px-8">
            <Logo />

            {/* Desktop nav */}
            <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
              {NAV.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={cx(
                    "whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-semibold transition 2xl:px-2.5",
                    isActive(item.to)
                      ? "bg-ink text-white"
                      : "text-ink/65 hover:bg-paper hover:text-ink"
                  )}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Search */}
            <form onSubmit={submitSearch} className="relative ml-auto hidden 2xl:block">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search laptops, brands…"
                className="w-44 rounded-full border border-ink/10 bg-paper py-2.5 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-ink/40 focus:w-56 focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/10 xl:w-52"
              />
            </form>

            {/* Actions: Search → Sign in → Cart → Manage (corner) */}
            <div className="ml-auto flex shrink-0 items-center gap-1 min-[400px]:gap-1.5">
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setMobileMenuOpen(false);
                }}
                className={cx(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition min-[400px]:h-10 min-[400px]:w-10 2xl:hidden",
                  searchOpen
                    ? "border-ink bg-ink text-white"
                    : "border-ink/10 text-ink hover:border-ink/30"
                )}
                aria-label="Search laptops"
                aria-expanded={searchOpen}
              >
                {searchOpen ? <X size={17} /> : <Search size={17} />}
              </button>
              <Link
                to={user ? "/orders" : "/login"}
                className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 px-2.5 text-xs font-semibold text-ink/70 transition hover:border-ink/30 hover:text-ink sm:flex"
                title={user ? "My Orders" : "Sign in"}
              >
                <User size={15} />
                <span className="hidden 2xl:inline">
                  {user ? user.name.split(" ")[0] : "Sign in"}
                </span>
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                className="relative flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-ink px-2.5 text-xs font-semibold text-white transition hover:bg-ink-700 min-[400px]:h-10 min-[400px]:px-3.5"
                aria-label="Open cart"
              >
                <ShoppingBag size={15} />
                <span className="hidden 2xl:inline">Cart</span>
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-deal px-1 text-[11px] font-bold text-white ring-2 ring-white">
                    {count}
                  </span>
                )}
              </button>

              <button
                onClick={openManage}
                className="flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-ink/10 bg-white text-xs font-semibold text-ink transition hover:border-ink/30 hover:bg-paper min-[400px]:h-10 min-[400px]:w-10 sm:w-auto sm:px-3"
                title="Management access"
                aria-label="Management access"
              >
                {isAdminUnlocked() ? (
                  <ShieldCheck size={15} className="text-accent" />
                ) : (
                  <Lock size={14} />
                )}
                <span className="hidden 2xl:inline">Manage</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setSearchOpen(false);
                }}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 text-ink transition hover:border-ink/30 min-[400px]:h-10 min-[400px]:w-10 xl:hidden"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Expandable search bar (below 2xl, where the inline bar is hidden) */}
          {searchOpen && (
            <div className="border-t border-ink/10 bg-white/95 px-4 py-3 backdrop-blur-xl 2xl:hidden">
              <form onSubmit={submitSearch} className="container-x relative !px-0">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
                />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search laptops — try HP, Dell, ThinkPad…"
                  className="input rounded-full py-3 pl-11 pr-24"
                  aria-label="Search laptops"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink-700"
                >
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Mobile menu */}
          {mobileMenuOpen && (
            <div className="border-t border-ink/10 bg-white/95 px-4 pb-5 pt-4 shadow-lg backdrop-blur-xl xl:hidden">
              <form onSubmit={submitSearch} className="relative mb-4">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/35"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search laptops, brands…"
                  className="input rounded-full pl-10"
                />
              </form>
              <nav className="grid grid-cols-2 gap-2">
                {NAV.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cx(
                      "rounded-xl px-4 py-3 text-sm font-semibold transition",
                      isActive(item.to)
                        ? "bg-ink text-white"
                        : "bg-paper text-ink/75 hover:text-ink"
                    )}
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink/75 transition hover:text-ink"
                >
                  Track Order
                </NavLink>
              </nav>
              <div className="mt-3 flex items-center gap-2">
                <Link
                  to={user ? "/orders" : "/login"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-outline flex-1 py-2.5 text-sm"
                >
                  {user ? `My Orders (${user.name.split(" ")[0]})` : "Sign in / Register"}
                </Link>
                <button
                  type="button"
                  onClick={openManage}
                  className="btn-outline px-4 py-2.5 text-sm"
                >
                  {isAdminUnlocked() ? (
                    <ShieldCheck size={15} className="text-accent" />
                  ) : (
                    <Lock size={15} />
                  )}
                  Manage
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

        {/* Mobile nav — all pages visible, no hamburger needed to find them */}
        <nav
          aria-label="Main"
          className="border-b border-ink/10 bg-white/95 backdrop-blur-xl xl:hidden"
        >
          <div className="container-x grid grid-cols-3 gap-1.5 px-3 py-2.5 min-[400px]:px-4 sm:px-6">
            {NAV.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cx(
                  "min-w-0 truncate rounded-full px-2 py-2 text-center text-[13px] font-semibold transition",
                  isActive(item.to)
                    ? "bg-ink text-white"
                    : "bg-paper text-ink/70 hover:text-ink"
                )}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

      {/* Management Password Modal (full centered) */}
      <AnimatePresence>
        {adminOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAdminOpen(false)}
              className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="pointer-events-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl bg-white shadow-2xl">
                <div className="relative bg-ink px-5 sm:px-6 pb-7 pt-6 text-white">
                  <button
                    onClick={() => setAdminOpen(false)}
                    className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
                    aria-label="Close"
                  >
                    <X size={15} />
                  </button>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-neon shadow-lg shadow-accent/40">
                    <KeyRound size={22} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">
                    Management Access
                  </h3>
                  <p className="mt-1 text-sm text-white/60">
                    Enter the admin password to manage stock and orders.
                  </p>
                </div>

                <div className="min-w-0 px-5 sm:px-6 py-6">
                  <label className="label" htmlFor="header-admin-pw">
                    Admin Password
                  </label>
                  <input
                    id="header-admin-pw"
                    type="password"
                    autoFocus
                    value={adminPassword}
                    onChange={(e) => {
                      setAdminPassword(e.target.value);
                      setAdminError("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                    placeholder="••••••••"
                    className="input w-full min-w-0"
                  />
                  {adminError && <p className="field-error">{adminError}</p>}
                  <button
                    onClick={handleUnlock}
                    className="btn-primary mt-4 w-full py-3"
                  >
                    <Lock size={15} /> Unlock Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;