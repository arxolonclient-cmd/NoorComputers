import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { registerUser } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";

export function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = useAuth((s) => s.set);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const update = (key: keyof typeof form) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const result = await registerUser({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
    });
    setLoading(false);

    if (result.ok) {
      set(result.user);
      pushToast(`Account created — welcome, ${result.user.name.split(" ")[0]}!`, "success");
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Make an account to see your orders easily."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-bold text-ink underline underline-offset-2">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="nc-label" htmlFor="rg-name">Full Name</label>
          <input
            id="rg-name"
            className="nc-input"
            value={form.name}
            onChange={(e) => update("name")(e.target.value)}
            placeholder="Ali Khan"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="nc-label" htmlFor="rg-email">Email</label>
            <input
              id="rg-email"
              type="email"
              className="nc-input"
              value={form.email}
              onChange={(e) => update("email")(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="nc-label" htmlFor="rg-phone">Phone</label>
            <input
              id="rg-phone"
              className="nc-input"
              value={form.phone}
              onChange={(e) => update("phone")(e.target.value)}
              placeholder="+91 98765 43210"
              required
            />
          </div>
        </div>

        <div>
          <label className="nc-label" htmlFor="rg-pw">Password</label>
          <div className="relative">
            <input
              id="rg-pw"
              type={showPw ? "text" : "password"}
              className="nc-input pr-12"
              value={form.password}
              onChange={(e) => update("password")(e.target.value)}
              placeholder="Min. 6 characters"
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

        <div>
          <label className="nc-label" htmlFor="rg-confirm">Confirm Password</label>
          <input
            id="rg-confirm"
            type={showPw ? "text" : "password"}
            className="nc-input"
            value={form.confirm}
            onChange={(e) => update("confirm")(e.target.value)}
            placeholder="Repeat your password"
            required
          />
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
            <UserPlus size={17} />
          )}
          Create account
        </button>

        <p className="text-center text-xs leading-relaxed text-ink/45">
          We use your details only for your orders.
        </p>
      </form>
    </AuthLayout>
  );
}

export default Register;
