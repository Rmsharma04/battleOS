import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PAGES, NAV } from "@/constants/testIds/nav";

export default function RegistrationPage() {
  return (
    <section data-testid={PAGES.registration} className="space-y-8 rise-in">
      <div>
        <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="inline-block h-px w-6 bg-[#EAFF00]" />
          <span>auth // new dancer</span>
        </div>
        <h1 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-5xl">
          Register
          <span className="block text-[#EAFF00]">// initiate</span>
        </h1>
        <p className="mt-3 font-mono text-sm leading-relaxed text-zinc-400">
          Claim your handle and step into the system.
        </p>
      </div>

      <form
        className="space-y-5 border border-white/15 bg-[#0A0A0A] p-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-2">
          <Label htmlFor="handle" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Handle
          </Label>
          <Input
            id="handle"
            type="text"
            placeholder="@bboy_neo"
            disabled
            className="h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email-reg" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Email
          </Label>
          <Input
            id="email-reg"
            type="email"
            placeholder="you@cypher.io"
            disabled
            className="h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password-reg" className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            Password
          </Label>
          <Input
            id="password-reg"
            type="password"
            placeholder="••••••••"
            disabled
            className="h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0"
          />
        </div>

        <Button
          type="submit"
          disabled
          data-testid={PAGES.primaryCta}
          className="h-11 w-full rounded-none bg-[#EAFF00] font-display text-xs font-black uppercase tracking-[0.2em] text-black hover:bg-[#D4E600] disabled:opacity-60"
        >
          Create account <span className="ml-2 font-mono text-[10px] opacity-70">// soon</span>
        </Button>
      </form>

      <p className="text-center font-mono text-xs text-zinc-500">
        Already in the system?{" "}
        <Link
          to="/login"
          data-testid={NAV.loginLink}
          className="text-[#EAFF00] transition-colors hover:text-white"
        >
          Sign in →
        </Link>
      </p>
    </section>
  );
}
