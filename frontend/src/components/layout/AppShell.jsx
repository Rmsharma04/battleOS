import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";

export const AppShell = () => {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
      <TopBar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-28 pt-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default AppShell;
