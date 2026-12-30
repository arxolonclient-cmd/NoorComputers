import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

export function NotFound() {
  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-narrow">
        <div className="nc-card nc-empty">
          <span className="nc-empty-icon">
            <SearchX size={30} />
          </span>
          <p className="mt-4 text-[15px] font-extrabold text-[#b95e00]">404</p>
          <h1 className="mt-1 text-[22px] font-extrabold text-ink">Page not found</h1>
          <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink/55">
            This page is not here. See our laptops or go back home.
          </p>
          <div className="mt-5 grid w-full max-w-[420px] gap-3 sm:grid-cols-2">
            <Link to="/shop" className="nc-btn-primary w-full">
              See laptops
            </Link>
            <Link to="/" className="nc-btn-outline w-full">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
