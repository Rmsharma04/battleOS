import { Users } from "lucide-react";
import { useEvent } from "@/contexts/EventContext";
import { EventStatusBadge } from "@/features/events/EventStatusBadge";
import {
  formatEventDate,
  formatUpdatedAt,
} from "@/features/events/constants";

function MetaRow({ label, children }) {
  return (
    <div className="border border-white/10 bg-black/40 p-4">
      <dt className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
        {label}
      </dt>
      <dd className="font-mono text-sm text-zinc-200">{children}</dd>
    </div>
  );
}

export default function EventOverviewPage() {
  const { event, permissions } = useEvent();

  if (!event) return null;

  const location = [event.venue, event.city, event.country]
    .filter(Boolean)
    .join(" · ");

  return (
    <section data-testid="event-overview" className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="inline-block h-px w-6 bg-[#EAFF00]" />
          <span>module // overview</span>
        </div>
        <h2 className="font-display text-2xl font-black uppercase tracking-tighter text-white sm:text-3xl">
          Event <span className="text-[#EAFF00]">// pulse</span>
        </h2>
        <p className="mt-2 max-w-lg font-mono text-sm text-zinc-400">
          Snapshot of this battle. Modules light up as the competition stack
          comes online.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <MetaRow label="Status">
          <EventStatusBadge status={event.status} />
        </MetaRow>
        <MetaRow label="Event Code">
          <span className="uppercase tracking-[0.18em] text-[#EAFF00]">
            {event.code}
          </span>
        </MetaRow>
        <MetaRow label="Venue">{location || "—"}</MetaRow>
        <MetaRow label="Date">{formatEventDate(event.event_date)}</MetaRow>
        <MetaRow label="Participants">
          <span className="inline-flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-zinc-500" />
            {event.participant_count ?? 0}
            <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
              // soon
            </span>
          </span>
        </MetaRow>
        <MetaRow label="Last Updated">
          {formatUpdatedAt(event.updated_at || event.created_at)}
        </MetaRow>
      </dl>

      <div className="border border-white/10 bg-[#0A0A0A] p-4 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
        access //{" "}
        <span className="text-zinc-300">
          {permissions.canEditEvent ? "edit unlocked" : "read only"}
        </span>
        {" · "}
        role{" "}
        <span className="text-[#EAFF00]">{permissions.role || "—"}</span>
      </div>
    </section>
  );
}
