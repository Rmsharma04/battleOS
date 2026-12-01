import { Archive, Eye, Pencil, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventStatusBadge } from "@/features/events/EventStatusBadge";
import {
  formatEventDate,
  formatUpdatedAt,
} from "@/features/events/constants";
import { cn } from "@/lib/utils";

export function EventCard({
  event,
  index = 0,
  isSessionEvent = false,
  busy = false,
  onOpen,
  onEdit,
  onArchive,
  onDelete,
}) {
  const location = [event.venue, event.city, event.country]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      data-testid={`event-card-${event.id}`}
      className={cn(
        "group relative border border-white/15 bg-[#0A0A0A] p-5 transition-colors duration-200",
        "hover:border-[#EAFF00]/35",
        "fade-in-up"
      )}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="absolute inset-0 grain pointer-events-none opacity-40" />

      <div className="relative space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <EventStatusBadge status={event.status} />
              {isSessionEvent && (
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  session
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-black uppercase leading-tight tracking-tighter text-white sm:text-2xl">
              {event.name}
            </h3>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EAFF00]">
              {event.code}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-3 font-mono text-xs text-zinc-400 sm:grid-cols-2">
          <div>
            <dt className="mb-1 text-[10px] uppercase tracking-[0.22em] text-zinc-600">
              Venue
            </dt>
            <dd className="text-zinc-300">{location || "—"}</dd>
          </div>
          <div>
            <dt className="mb-1 text-[10px] uppercase tracking-[0.22em] text-zinc-600">
              Date
            </dt>
            <dd className="text-zinc-300">{formatEventDate(event.event_date)}</dd>
          </div>
          <div>
            <dt className="mb-1 text-[10px] uppercase tracking-[0.22em] text-zinc-600">
              Participants
            </dt>
            <dd className="flex items-center gap-2 text-zinc-300">
              <Users className="h-3.5 w-3.5 text-zinc-500" />
              {event.participant_count ?? 0}
              <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                // soon
              </span>
            </dd>
          </div>
          <div>
            <dt className="mb-1 text-[10px] uppercase tracking-[0.22em] text-zinc-600">
              Last Updated
            </dt>
            <dd className="text-zinc-300">
              {formatUpdatedAt(event.updated_at || event.created_at)}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => onOpen?.(event)}
            className="h-10 rounded-none border-white/20 bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-transform active:scale-[0.98] hover:border-[#EAFF00] hover:bg-[#EAFF00]/10 hover:text-[#EAFF00]"
          >
            <Eye className="h-3.5 w-3.5" />
            Open
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => onEdit?.(event)}
            className="h-10 rounded-none border-white/20 bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-transform active:scale-[0.98] hover:border-[#EAFF00] hover:bg-[#EAFF00]/10 hover:text-[#EAFF00]"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy || event.status === "Archived"}
            onClick={() => onArchive?.(event)}
            className="h-10 rounded-none border-white/20 bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-transform active:scale-[0.98] hover:border-zinc-300 hover:bg-white/5 disabled:opacity-40"
          >
            <Archive className="h-3.5 w-3.5" />
            Archive
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => onDelete?.(event)}
            className="h-10 rounded-none border-[#FF3B30]/40 bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF3B30] transition-transform active:scale-[0.98] hover:border-[#FF3B30] hover:bg-[#FF3B30]/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      </div>
    </article>
  );
}
