import { Link, useLocation } from "react-router-dom";
import { Heart, Home, Laptop, User } from "lucide-react";
import { useWishlist } from "../store/wishlist";

const ITEMS = [
  { label: "Home", to: "/", Icon: Home },
  { label: "Laptops", to: "/shop", Icon: Laptop },
  { label: "Wishlist", to: "/wishlist", Icon: Heart },
  { label: "Profile", to: "/profile", Icon: User },
];

/** Mobile fixed bottom nav: Home | Laptops | Wishlist | Profile */
export function BottomNav() {
  const { pathname } = useLocation();
  const wishCount = useWishlist((s) => s.ids.length);

  const isActive = (to: string) => {
    if (to === "/") return pathname === "/";
    if (to === "/shop") return pathname === "/shop" || pathname.startsWith("/product/");
    return pathname === to;
  };

  return (
    <nav
      aria-label="Bottom"
      className="fixed inset-x-0 bottom-0 z-[80] border-t border-ink/10 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid h-16 grid-cols-4">
        {ITEMS.map(({ label, to, Icon }) => {
          const active = isActive(to);
          return (
            <Link
              key={label}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[12px] ${
                active ? "font-bold text-ink" : "font-semibold text-ink/60"
              }`}
            >
              <span
                className={`relative grid place-items-center rounded-full px-5 py-1 ${
                  active ? "bg-accent" : ""
                }`}
              >
                <Icon size={23} />
                {label === "Wishlist" && wishCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                    {wishCount}
                  </span>
                )}
              </span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
