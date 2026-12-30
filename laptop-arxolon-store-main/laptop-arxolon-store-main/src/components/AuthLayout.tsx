import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

/** Simple sample-style account shell: one white card, easy words. */
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="nc-page">
      <div className="nc-wrap nc-wrap-narrow">
        <Link to="/" className="nc-breadcrumb">
          <ChevronLeft size={16} /> Home
        </Link>

        <div className="mx-auto mt-5 w-full max-w-[520px]">
          <div className="text-center">
            <img
              src="/images/noor-logo.png"
              alt="Noor Computers"
              className="mx-auto h-12 w-auto max-w-[170px] object-contain"
            />
            <h1 className="nc-title mt-4">{title}</h1>
            <p className="nc-sub">{subtitle}</p>
          </div>

          <div className="nc-card nc-card-pad mt-5">
            {children}
            <div className="mt-6 border-t border-ink/8 pt-5 text-center text-[14.5px] text-ink/60">
              {footer}
            </div>
          </div>

          <p className="mt-5 text-center text-[13.5px] text-ink/55">
            Need help?{" "}
            <Link to="/contact" className="font-bold text-ink underline underline-offset-2">
              Contact us
            </Link>{" "}
            or call +91 84548 04048.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
