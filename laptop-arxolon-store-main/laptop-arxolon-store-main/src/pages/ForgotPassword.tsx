import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, KeyRound, Loader2, MailCheck, RefreshCw } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import { createResetCode, resetPassword } from "../api/store";
import { useAuth } from "../store/auth";
import { useToast } from "../store/toast";

export function ForgotPassword() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = useAuth((s) => s.set);
  const pushToast = useToast((s) => s.push);
  const navigate = useNavigate();

  const requestCode = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const result = createResetCode(email);
      setLoading(false);
      if (result.ok) {
        setDemoCode(result.code);
        setStep(2);
        pushToast("Reset code generated.", "info");
      } else {
        setError(result.error);
      }
    }, 400);
  };

  const doReset = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    const result = await resetPassword(email, code, password);
    setLoading(false);

    if (result.ok) {
      set(result.user);
      pushToast("Password updated — you're signed in!", "success");
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  return (
    <AuthLayout
      title={step === 1 ? "Reset your password" : "Enter reset code"}
      subtitle={
        step === 1
          ? "Type your email. We will make a one-time code for you."
          : "Type the code and choose a new password."
      }
      footer={
        step === 2 ? (
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setCode("");
              setError("");
            }}
            className="inline-flex items-center gap-1 font-bold text-ink underline underline-offset-2"
          >
            <ArrowLeft size={14} /> Use a different email
          </button>
        ) : (
          <>
            Remembered it?{" "}
            <Link to="/login" className="font-bold text-ink underline underline-offset-2">
              Back to sign in
            </Link>
          </>
        )
      }
    >
      {step === 1 ? (
        <form onSubmit={requestCode} className="space-y-4">
          <div>
            <label className="nc-label" htmlFor="fp-email">Account Email</label>
            <input
              id="fp-email"
              type="email"
              className="nc-input"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="you@example.com"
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
              <MailCheck size={17} />
            )}
            Make reset code
          </button>
        </form>
      ) : (
        <form onSubmit={doReset} className="space-y-4">
          {/* Demo notice */}
          <div className="rounded-xl border border-[#fda739]/50 bg-[#fff4e0] p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b95e00]">
              <RefreshCw size={13} /> Your reset code
            </p>
            <p className="mt-2 text-sm text-ink/70">
              Your one-time reset code is:{" "}
              <span className="text-lg font-extrabold tracking-widest text-ink">
                {demoCode}
              </span>
            </p>
          </div>

          <div>
            <label className="nc-label" htmlFor="fp-code">Reset Code</label>
            <input
              id="fp-code"
              className="nc-input text-center text-lg font-bold tracking-[0.4em]"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError("");
              }}
              placeholder="000000"
              inputMode="numeric"
              maxLength={6}
              required
            />
          </div>

          <div>
            <label className="nc-label" htmlFor="fp-new">New Password</label>
            <input
              id="fp-new"
              type="password"
              className="nc-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 6 characters"
              required
            />
          </div>

          <div>
            <label className="nc-label" htmlFor="fp-confirm">Confirm New Password</label>
            <input
              id="fp-confirm"
              type="password"
              className="nc-input"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat new password"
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
              <KeyRound size={17} />
            )}
            Set new password
          </button>
        </form>
      )}
    </AuthLayout>
  );
}

export default ForgotPassword;
