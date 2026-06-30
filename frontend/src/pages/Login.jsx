import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { routeForRole } from "@/lib/auth";
import { PAGES } from "@/constants/testIds/nav";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [eventCode, setEventCode] = useState("");
  const [username, setUsername]   = useState("");
  const [password, setPassword]   = useState("");
  const [error, setError]         = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const me = await login({
        eventCode: eventCode.trim(),
        username: username.trim(),
        password,
      });
      // Honor `from` if it matches the user's role landing area; otherwise
      // route to the role's default dashboard.
      const target = routeForRole(me.role);
      const from = location.state?.from;
      navigate(from && from !== "/login" ? from : target, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section data-testid={PAGES.login} className="space-y-8 rise-in">
      <div>
        <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="inline-block h-px w-6 bg-[#EAFF00]" />
          <span>auth // sign in</span>
        </div>
        <h1 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-5xl">
          Login
          <span className="block text-[#EAFF00]">// access</span>
        </h1>
        <p className="mt-3 font-mono text-sm leading-relaxed text-zinc-400">
          Enter your event code and credentials to step into the system.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-5 border border-white/15 bg-[#0A0A0A] p-6"
      >
        <div className="space-y-2">
          <Label htmlFor="event_code" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Event Code
          </Label>
          <Input
            id="event_code"
            data-testid="login-event-code-input"
            type="text"
            autoComplete="off"
            placeholder="DEMO2026"
            value={eventCode}
            onChange={(e) => setEventCode(e.target.value.toUpperCase())}
            disabled={submitting}
            className="h-11 rounded-none border-white/20 bg-transparent font-mono uppercase tracking-[0.15em] text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="username" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Username
          </Label>
          <Input
            id="username"
            data-testid="login-username-input"
            type="text"
            autoComplete="username"
            placeholder="admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={submitting}
            className="h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Password
          </Label>
          <Input
            id="password"
            data-testid="login-password-input"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={submitting}
            className="h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        {error && (
          <div
            data-testid="login-error"
            className="flex items-start gap-2 border border-[#FF3B30]/40 bg-[#FF3B30]/[0.08] px-3 py-2 font-mono text-xs text-[#FF3B30]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={submitting || !eventCode || !username || !password}
          data-testid="login-submit-button"
          className="h-11 w-full rounded-none bg-[#EAFF00] font-display text-xs font-black uppercase tracking-[0.2em] text-black hover:bg-[#D4E600] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
            </>
          ) : (
            <>Sign in</>
          )}
        </Button>
      </form>
    </section>
  );
}
