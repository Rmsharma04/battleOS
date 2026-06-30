import { Outlet } from "react-router-dom";
import { TopBar } from "./TopBar";

/**
 * AuthShell — used by /login and /registration.
 * No bottom navigation; minimal chrome.
 */
export const AuthShell = () => {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#050505] text-white">
      <TopBar variant="auth" />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthShell;
