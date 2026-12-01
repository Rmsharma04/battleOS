import { NavLink, useParams } from "react-router-dom";
import { WORKSPACE_NAV } from "@/features/events/workspace/nav";
import { cn } from "@/lib/utils";

/**
 * Mobile: horizontal scroll tabs.
 * Desktop (md+): left rail beside content via parent grid.
 */
export function EventWorkspaceNav({ orientation = "horizontal", className }) {
  const { eventId } = useParams();

  return (
    <nav
      data-testid="event-workspace-nav"
      aria-label="Event modules"
      className={cn(
        orientation === "vertical"
          ? "flex flex-col gap-1"
          : "flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {WORKSPACE_NAV.map(({ id, label, path, icon: Icon }) => (
        <NavLink
          key={id}
          to={`/events/${eventId}/${path}`}
          data-testid={`event-nav-${id}`}
          className={({ isActive }) =>
            cn(
              "group flex shrink-0 items-center gap-2 border px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
              orientation === "vertical" ? "w-full" : "",
              isActive
                ? "border-[#EAFF00] bg-[#EAFF00]/10 text-[#EAFF00]"
                : "border-white/10 text-zinc-500 hover:border-white/25 hover:text-white"
            )
          }
        >
          <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
