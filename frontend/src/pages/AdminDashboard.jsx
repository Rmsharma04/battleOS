import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, LayoutDashboard, Loader2, Plus } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { PAGES } from "@/constants/testIds/nav";
import { useAuth } from "@/contexts/AuthContext";
import { EventCard } from "@/features/events/EventCard";
import { EventFormModal } from "@/features/events/EventFormModal";
import { DeleteEventDialog } from "@/features/events/DeleteEventDialog";
import { useEvents } from "@/features/events/useEvents";

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    events,
    loading,
    error,
    mutating,
    setError,
    create,
    update,
    archive,
    remove,
  } = useEvents();

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("create");
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const sessionEventId = user?.event?.id;
  const welcomeName = user?.username || "admin";
  const sortedEvents = useMemo(() => events, [events]);

  function openCreate() {
    setFormMode("create");
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(event) {
    setFormMode("edit");
    setEditing(event);
    setFormOpen(true);
  }

  function handleOpen(event) {
    navigate(`/events/${event.id}`);
  }

  async function handleFormSubmit(payload) {
    if (formMode === "edit" && editing) {
      await update(editing.id, payload);
    } else {
      await create(payload);
    }
    setFormOpen(false);
    setEditing(null);
  }

  async function handleArchive(event) {
    setError("");
    try {
      await archive(event.id);
    } catch {
      /* surfaced via error state */
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await remove(deleteTarget.id);
      setDeleteTarget(null);
    } catch {
      /* keep dialog open; error banner shows */
    }
  }

  return (
    <div data-testid={PAGES.admin} className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          className="mb-0"
          kicker="role // organizer"
          title={
            <>
              Events
              <span className="block text-[#EAFF00]">// dashboard</span>
            </>
          }
          description={`Welcome back, ${welcomeName}. Create battles, track status, and open an event workspace to operate.`}
        />
        <Button
          type="button"
          onClick={openCreate}
          data-testid="admin-create-event"
          className="h-11 shrink-0 rounded-none bg-[#EAFF00] px-5 font-display text-xs font-black uppercase tracking-[0.2em] text-black transition-transform hover:bg-[#D4E600] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Create Event
        </Button>
      </div>

      {error && (
        <div className="flex items-start gap-2 border border-[#FF3B30]/40 bg-[#FF3B30]/[0.08] px-3 py-2 font-mono text-xs text-[#FF3B30]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center border border-white/10 bg-[#0A0A0A] py-16 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
          <Loader2 className="mr-3 h-4 w-4 animate-spin text-[#EAFF00]" />
          Loading events…
        </div>
      ) : sortedEvents.length === 0 ? (
        <EmptyState
          code="0xEV-EMPTY"
          title="No events yet"
          description="Create your first battle and start building your competition."
          icon={LayoutDashboard}
          cta="Create Event"
          onCta={openCreate}
        />
      ) : (
        <section className="space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
            {sortedEvents.length} event{sortedEvents.length === 1 ? "" : "s"}
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {sortedEvents.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                busy={mutating}
                isSessionEvent={sessionEventId === event.id}
                onOpen={handleOpen}
                onEdit={openEdit}
                onArchive={handleArchive}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        </section>
      )}

      <EventFormModal
        open={formOpen}
        mode={formMode}
        initialEvent={editing}
        submitting={mutating}
        onOpenChange={setFormOpen}
        onSubmit={handleFormSubmit}
      />

      <DeleteEventDialog
        event={deleteTarget}
        open={Boolean(deleteTarget)}
        submitting={mutating}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
