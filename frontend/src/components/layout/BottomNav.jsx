import { NavLink } from "react-router-dom";
import { LayoutDashboard, Mic, Gavel, Trophy, Settings as SettingsIcon } from "lucide-react";
import { NAV } from "@/constants/testIds/nav";
import { cn } from "@/lib/utils";

const items = [
  { to: "/admin",    label: "Admin",   icon: LayoutDashboard, testId: NAV.navAdmin },
  { to: "/emcee",    label: "Emcee",   icon: Mic,             testId: NAV.navEmcee },
  { to: "/judge",    label: "Judge",   icon: Gavel,           testId: NAV.navJudge },
  { to: "/results",  label: "Results", icon: Trophy,          testId: NAV.navResults },
  { to: "/settings", label: "Config",  icon: SettingsIcon,    testId: NAV.navSettings },
];

export const BottomNav = () => {
  return (
    <nav
      data-testid={NAV.bottomNav}
      className="fixed bottom-0 inset-x-0 z-40 border-t border-white/10 bg-black/85 backdrop-blur-xl supports-[backdrop-filter]:bg-black/60"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto flex max-w-3xl items-stretch justify-between px-2">
        {items.map(({ to, label, icon: Icon, testId }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              data-testid={testId}
              className={({ isActive }) =>
                cn(
                  "group relative flex h-16 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.18em] font-mono transition-colors",
                  isActive ? "text-[#EAFF00]" : "text-zinc-500 hover:text-white"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-[2px] w-8 -translate-x-1/2 transition-all duration-300",
                      isActive ? "bg-[#EAFF00] opacity-100" : "opacity-0"
                    )}
                  />
                  <Icon
                    className={cn(
                      "h-5 w-5 transition-transform duration-200",
                      isActive ? "scale-110 drop-shadow-[0_0_8px_rgba(234,255,0,0.6)]" : "scale-100"
                    )}
                    strokeWidth={isActive ? 2.4 : 1.8}
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default BottomNav;
