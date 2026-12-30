/**
 * Floating WhatsApp button — right side, every page.
 * Small green button so it never hides the words underneath
 * on mobile. Official WhatsApp glyph, opens the shop number.
 *
 * Form pages (checkout / login / register / forgot-password): the
 * button is smaller and sits up beside the breadcrumb, away from
 * the form card, so it covers no input, text, button, or the
 * sticky Send order / Sign in bar. WhatsApp access stays the same.
 *
 * Listing (/shop) on mobile: a fixed bottom button covered the
 * right card's Compare button while scrolling, so there the
 * button is smaller and docked at the top beside the page title
 * (absolute, scrolls away with the page).
 *
 * Product detail on mobile: the button sits at the bottom-right
 * like the other pages, raised above the sticky Buy now bar and
 * the bottom nav so it never covers Buy now, the cart button,
 * Compare, the title, or the gallery. Desktop keeps the usual
 * fixed bottom-right button.
 */
import { useLocation } from "react-router-dom";

const FORM_PAGES = ["/checkout", "/login", "/register", "/forgot-password"];

export function WhatsAppFloat() {
  const { pathname } = useLocation();
  const isFormPage = FORM_PAGES.includes(pathname);
  const isShopPage = pathname === "/shop";
  const isProductPage = pathname.startsWith("/product/");
  const isDockedPage = isFormPage || isShopPage;
  const position = isFormPage
    ? "fixed right-4 top-[166px] h-10 w-10 md:right-6 md:top-[190px]"
    : isShopPage
      ? "absolute right-4 top-[150px] h-10 w-10 md:fixed md:bottom-6 md:right-6 md:top-auto md:h-[52px] md:w-[52px]"
      : isProductPage
        ? "fixed bottom-[152px] right-4 h-12 w-12 md:bottom-6 md:right-6 md:h-[52px] md:w-[52px]"
        : "fixed bottom-[84px] right-4 h-12 w-12 sm:h-[52px] sm:w-[52px] md:bottom-6 md:right-6";
  return (
    <a
      href="https://wa.me/918454804048?text=Hello%20Noor%20Computers%2C%20I%20have%20a%20question."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Noor Computers on WhatsApp: +91 84548 04048"
      title="WhatsApp: +91 84548 04048"
      className={`group ${position} z-[85] grid place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-8px_rgba(37,211,102,0.75)] ring-2 ring-white/70 transition hover:-translate-y-0.5 hover:bg-[#1eb85a]`}
    >
      <svg viewBox="0 0 32 32" className={`relative fill-current ${isDockedPage ? "h-5 w-5 md:h-6 md:w-6" : "h-6 w-6"}`} aria-hidden>
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7L4.9 27l5.3-1.4c1.8 1 3.7 1.5 5.8 1.5 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.8 1 1-3.7-.2-.4c-1-1.6-1.5-3.4-1.5-5.3C6 9.6 10.5 5.1 16 5.1s10 4.5 10 9.8-4.5 9.9-10 9.9zm5.5-7.4c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-1-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" />
      </svg>
      <span className="sr-only">WhatsApp Noor Computers</span>
    </a>
  );
}

export default WhatsAppFloat;
