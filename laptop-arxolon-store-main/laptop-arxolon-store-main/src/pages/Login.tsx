import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { loginUser } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = useAuth((s) => s.set);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await loginUser(email, password);
    setLoading(false);

    if (result.ok) {
      set(result.user);
      pushToast(`Welcome back, ${result.user.name.split(" ")[0]}!`, "success");
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <AuthLayout
      title="Your account"
      subtitle="Sign in to see your orders. You can also buy without signing in."
      footer={
        <>
          New to Noor Computers?{" "}
          <Link to="/register" className="inline-flex min-h-10 items-center font-bold text-ink underline underline-offset-2">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="nc-label" htmlFor="lg-email">Email</label>
          <input
            id="lg-email"
            type="email"
            className="nc-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="nc-label" htmlFor="lg-pw">Password</label>
          <div className="relative">
            <input
              id="lg-pw"
              type={showPw ? "text" : "password"}
              className="nc-input pr-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-ink/40 transition hover:text-ink"
              aria-label="Toggle password visibility"
            >
              {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex min-h-10 cursor-pointer items-center gap-2 font-semibold text-ink/60">
            <input type="checkbox" defaultChecked className="h-5 w-5 accent-[#fda739]" />
            Keep me signed in
          </label>
          <Link to="/forgot-password" className="inline-flex min-h-10 items-center font-bold text-ink underline underline-offset-2">
            Forgot password?
          </Link>
        </div>

        {error && (
          <p className="nc-alert-error">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="nc-btn-primary w-full">
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <LogIn size={17} />
          )}
          Sign in
        </button>
      </form>

      <p className="mt-4 mt-4 rounded-xl bg-[#EEF2F7] px-4 py-3 text-center text-[13px] font-semibold text-ink/60">
        You can also buy as a guest. An account is optional.
      </p>
    </AuthLayout>
  );
}

export default Login;
