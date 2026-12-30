import { Link, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  LogIn,
  LogOut,
  PackageSearch,
  Scale,
  ShoppingCart,
  User,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../store/auth";
import { cartCount, useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { useCompare, useWishlist } from "../store/wishlist";

/** Simple profile page: account, orders, wishlist, cart. */
export function Profile() {
  const user = useAuth((s) => s.user);
  const setUser = useAuth((s) => s.set);
  const navigate = useNavigate();
  const setCartOpen = useUI((s) => s.setCartOpen);
  const wishCount = useWishlist((s) => s.ids.length);
  const compareCount = useCompare((s) => s.ids.length);
  const count = cartCount(useCart((s) => s.items));

  const rows = [
    { label: "Your orders", sub: "See and track your orders", to: "/orders", Icon: PackageSearch },
    { label: "Wishlist", sub: `${wishCount} saved laptop${wishCount === 1 ? "" : "s"}`, to: "/wishlist", Icon: Heart },
    { label: "Compare laptops", sub: `${compareCount} laptop${compareCount === 1 ? "" : "s"} selected`, to: "/compare", Icon: Scale },
    { label: "Questions people ask", sub: "Simple answers and help", to: "/faq", Icon: User },
    { label: "Warranty & support", sub: "Testing guarantee and support", to: "/warranty", Icon: PackageSearch },
    { label: "Contact us", sub: "Call, WhatsApp or visit the shop", to: "/contact", Icon: User },
  ];

  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-narrow">
        <Link to="/" className="nc-breadcrumb"><ChevronLeft size={16} /> Home</Link>
        <h1 className="nc-title mt-3">Profile</h1>
        <p className="nc-sub">Your account, orders and saved laptops.</p>

        <div className="nc-card mt-5 flex items-center gap-4 p-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#EEF2F7] text-ink">
            <User size={26} />
          </span>
          {user ? (
            <div className="min-w-0">
              <p className="truncate text-[18px] font-bold text-ink">{user.name}</p>
              <p className="truncate text-[14px] text-ink/60">{user.email}</p>
              {user.phone && <p className="text-[14px] text-ink/60">{user.phone}</p>}
            </div>
          ) : (
            <div>
              <p className="text-[18px] font-bold text-ink">Welcome</p>
              <p className="text-[14px] text-ink/60">
                Sign in to see your orders easily. You can also buy without signing in.
              </p>
            </div>
          )}
        </div>

        {!user && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              className="nc-btn-primary"
            >
              <LogIn size={18} /> Sign in
            </Link>
            <Link
              to="/register"
              className="nc-btn-outline bg-white"
            >
              <UserPlus size={18} /> Create account
            </Link>
          </div>
        )}

        <div className="mt-4 grid gap-3">
          {rows.map(({ label, sub, to, Icon }) => (
            <Link
              key={label}
              to={to}
              className="nc-card flex min-h-[72px] items-center gap-3 px-4 py-3"
            >
              <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-[#EEF2F7] text-ink">
                <Icon size={20} />
              </span>
              <span className="flex-1">
                <span className="block text-[16px] font-bold text-ink">{label}</span>
                <span className="block text-[13px] text-ink/55">{sub}</span>
              </span>
              <ChevronRight size={19} className="text-ink/35" />
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="nc-card flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left"
          >
            <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-[#EEF2F7] text-ink">
              <ShoppingCart size={20} />
            </span>
            <span className="flex-1">
              <span className="block text-[16px] font-bold text-ink">Your cart</span>
              <span className="block text-[13px] text-ink/55">
                {count} item{count === 1 ? "" : "s"} in cart
              </span>
            </span>
            <ChevronRight size={19} className="text-ink/35" />
          </button>
        </div>

        {user && (
          <button
            type="button"
            onClick={() => {
              setUser(null);
              navigate("/");
            }}
            className="nc-btn-outline mt-4 w-full bg-white"
          >
            <LogOut size={18} /> Sign out
          </button>
        )}
      </div>
    </div>
  );
}

export default Profile;
