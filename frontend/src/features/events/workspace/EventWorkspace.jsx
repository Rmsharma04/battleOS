import { Outlet } from "react-router-dom";
import { AlertCircle, Loader2 } from "lucide-react";
import { useEvent } from "@/contexts/EventContext";
import { EventWorkspaceHeader } from "@/features/events/workspace/EventWorkspaceHeader";
import { EventWorkspaceNav } from "@/features/events/workspace/EventWorkspaceNav";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function EventWorkspace() {
  const { status, error, refreshEvent } = useEvent();

  if (status === "loading") {
    return (
      <div
        data-testid="event-workspace-loading"
        className="flex items-center justify-center border border-white/10 bg-[#0A0A0A] py-20 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500"
      >
        <Loader2 className="mr-3 h-4 w-4 animate-spin text-[#EAFF00]" />
        Loading event…
      </div>
    );
  }

  if (status === "error") {
    return (
      <div
        data-testid="event-workspace-error"
        className="space-y-4 border border-[#FF3B30]/40 bg-[#0A0A0A] p-6"
      >
        <div className="flex items-start gap-2 font-mono text-xs text-[#FF3B30]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error || "Event not found"}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            onClick={() => refreshEvent()}
            className="h-10 rounded-none bg-[#EAFF00] px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-black hover:bg-[#D4E600]"
          >
            Retry
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-none border-white/20 bg-transparent px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:border-[#EAFF00] hover:text-[#EAFF00]"
          >
            <Link to="/admin">Back to dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="event-workspace" className="space-y-6">
      <EventWorkspaceHeader />

      {/* Mobile / tablet: horizontal tabs */}
      <div className="md:hidden">
        <EventWorkspaceNav orientation="horizontal" />
      </div>

      {/* Desktop: left nav + content */}
      <div className="md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6">
        <aside className="hidden md:block">
          <EventWorkspaceNav orientation="vertical" className="sticky top-20" />
        </aside>
        <div className="min-w-0 fade-in-up">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default EventWorkspace;
