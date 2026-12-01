import { Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export function DeleteEventDialog({
  event,
  open,
  submitting = false,
  onOpenChange,
  onConfirm,
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-none border-white/15 bg-[#0A0A0A] text-white">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-xl font-black uppercase tracking-tighter">
            Delete <span className="text-[#FF3B30]">// event</span>
          </AlertDialogTitle>
          <AlertDialogDescription className="font-mono text-sm text-zinc-400">
            This will permanently remove{" "}
            <span className="text-white">{event?.name}</span>
            {event?.code ? (
              <>
                {" "}
                (<span className="text-[#EAFF00]">{event.code}</span>)
              </>
            ) : null}
            . Staff accounts tied to this event will also be removed. This cannot
            be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={submitting}
            className="rounded-none border-white/20 bg-transparent font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 hover:bg-white/5 hover:text-white"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={submitting}
            onClick={(e) => {
              e.preventDefault();
              onConfirm?.();
            }}
            className="rounded-none bg-[#FF3B30] font-mono text-[10px] uppercase tracking-[0.18em] text-white hover:bg-[#ff5248]"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Deleting…
              </>
            ) : (
              "Delete event"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
