import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Radio, Signal, LogIn, LogOut } from "lucide-react";
import { NAV } from "@/constants/testIds/nav";
import { useAuth } from "@/contexts/AuthContext";

const pad = (n) => String(n).padStart(2, "0");

export const TopBar = ({ variant = "app" }) => {
  const [time, setTime] = useState(new Date());
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const stamp = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header
      data-testid={NAV.topBar}
      className="sticky top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur-xl"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
        <Link
          to={variant === "auth" ? "/login" : "/settings"}
          data-testid={NAV.brandMark}
          className="group flex items-center gap-2.5"
        >
          <span className="relative flex h-8 w-8 items-center justify-center border border-white/20 transition-colors group-hover:border-[#EAFF00]">
            <span className="absolute inset-[3px] bg-[#EAFF00] transition-transform group-hover:scale-90" />
            <span className="relative font-display text-[10px] font-black text-black">B</span>
          </span>
          <span className="font-display text-sm font-black uppercase tracking-tight">
            Battle<span className="text-[#EAFF00]">OS</span>
          </span>
        </Link>

        {variant === "app" ? (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 sm:flex">
              <span className="flex items-center gap-1.5">
                <Signal className="h-3 w-3 text-[#EAFF00]" />
                online
              </span>
              <span className="flex items-center gap-1.5">
                <Radio className="h-3 w-3 animate-pulse text-[#FF3B30]" />
                live
              </span>
              <span className="tabular-nums text-white">{stamp}</span>
            </div>
            {user && (
              <div className="flex items-center gap-3">
                <div className="hidden flex-col items-end leading-tight sm:flex">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                    {user.role}
                  </span>
                  <span className="font-display text-xs font-bold uppercase text-white">
                    {user.username}
                  </span>
                </div>
                <button
                  type="button"
                  data-testid={NAV.logoutLink}
                  onClick={handleLogout}
                  className="flex h-8 items-center gap-1.5 border border-white/15 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
                >
                  <LogOut className="h-3 w-3" />
                  logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            data-testid={NAV.loginLink}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-[#EAFF00]"
          >
            <LogIn className="h-3 w-3" />
            sign in
          </Link>
        )}
      </div>
    </header>
  );
};

export default TopBar;
