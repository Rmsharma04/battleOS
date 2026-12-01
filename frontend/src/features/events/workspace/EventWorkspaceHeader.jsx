import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { EventStatusBadge } from "@/features/events/EventStatusBadge";
import { useEvent } from "@/contexts/EventContext";

export function EventWorkspaceHeader() {
  const { event } = useEvent();

  if (!event) return null;

  return (
    <header className="space-y-4 rise-in" data-testid="event-workspace-header">
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-[#EAFF00]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Events // dashboard
      </Link>

      <div className="space-y-3 border border-white/15 bg-[#0A0A0A] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <EventStatusBadge status={event.status} />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#EAFF00]">
            {event.code}
          </span>
        </div>
        <h1 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-4xl">
          {event.name}
        </h1>
      </div>
    </header>
  );
}
