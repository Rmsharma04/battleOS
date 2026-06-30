import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";

/**
 * AppShell — used by the authenticated/operational pages
 * (Admin, Emcee, Judge, Results, Settings).
 * Includes the TopBar and the 5-tab BottomNav.
 */
export const AppShell = () => {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
      <TopBar variant="app" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-28 pt-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default AppShell;
