import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/**
 * Wraps the authenticated AppShell.
 *
 * Behavior:
 *  - status "loading": render a minimal skeleton (avoids redirect flicker on refresh)
 *  - status "anon":    redirect to /login
 *  - status "authed":  if `roles` is provided and the user's role isn't in it,
 *                      bounce them to their own role's dashboard. Otherwise render.
 */
export function ProtectedRoute({ roles }) {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
        // booting…
      </div>
    );
  }

  if (status === "anon") {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && roles.length && !roles.includes(user.role)) {
    // Logged in but wrong role for this route — send them to their own home.
    const fallback =
      ({
        admin: "/admin",
        registration: "/registration",
        judge: "/judge",
        emcee: "/emcee",
      })[user.role] ?? "/login";
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
