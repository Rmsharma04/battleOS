import { useEffect, useState } from "react";
import { Loader2, RefreshCw, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EVENT_STATUSES,
  generateEventCode,
} from "@/features/events/constants";

const EMPTY = {
  name: "",
  venue: "",
  city: "",
  country: "",
  event_date: "",
  code: "",
  status: "Draft",
};

const fieldClass =
  "h-11 rounded-none border-white/20 bg-transparent font-mono text-white placeholder:text-zinc-600 focus-visible:border-[#EAFF00] focus-visible:ring-0";

export function EventFormModal({
  open,
  mode = "create",
  initialEvent = null,
  submitting = false,
  onOpenChange,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    if (mode === "edit" && initialEvent) {
      setForm({
        name: initialEvent.name || "",
        venue: initialEvent.venue || "",
        city: initialEvent.city || "",
        country: initialEvent.country || "",
        event_date: initialEvent.event_date || "",
        code: initialEvent.code || "",
        status: initialEvent.status || "Draft",
      });
    } else {
      setForm({ ...EMPTY, code: generateEventCode() });
    }
  }, [open, mode, initialEvent]);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const name = form.name.trim();
    const code = form.code.trim().toUpperCase();
    if (!name) {
      setError("Event name is required");
      return;
    }
    if (!code) {
      setError("Event code is required");
      return;
    }

    const payload = {
      name,
      code,
      venue: form.venue.trim() || null,
      city: form.city.trim() || null,
      country: form.country.trim() || null,
      event_date: form.event_date || null,
      status: form.status || "Draft",
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.message || "Could not save event");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid="event-form-modal"
        className="max-h-[90vh] overflow-y-auto rounded-none border-white/15 bg-[#0A0A0A] text-white sm:max-w-lg"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-black uppercase tracking-tighter">
            {mode === "edit" ? (
              <>
                Edit <span className="text-[#EAFF00]">// event</span>
              </>
            ) : (
              <>
                Create <span className="text-[#EAFF00]">// event</span>
              </>
            )}
          </DialogTitle>
          <DialogDescription className="font-mono text-xs text-zinc-500">
            {mode === "edit"
              ? "Update event details. Code must stay unique."
              : "Spin up a new battle. Name and unique code are required."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor="event-name"
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
            >
              Event Name *
            </Label>
            <Input
              id="event-name"
              data-testid="event-name-input"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              disabled={submitting}
              placeholder="Demo Battle"
              className={fieldClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="event-venue"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
              >
                Venue
              </Label>
              <Input
                id="event-venue"
                value={form.venue}
                onChange={(e) => setField("venue", e.target.value)}
                disabled={submitting}
                placeholder="The Cypher Spot"
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="event-date"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
              >
                Event Date
              </Label>
              <Input
                id="event-date"
                type="date"
                value={form.event_date}
                onChange={(e) => setField("event_date", e.target.value)}
                disabled={submitting}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="event-city"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
              >
                City
              </Label>
              <Input
                id="event-city"
                value={form.city}
                onChange={(e) => setField("city", e.target.value)}
                disabled={submitting}
                placeholder="Berlin"
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="event-country"
                className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
              >
                Country
              </Label>
              <Input
                id="event-country"
                value={form.country}
                onChange={(e) => setField("country", e.target.value)}
                disabled={submitting}
                placeholder="Germany"
                className={fieldClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="event-code"
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
            >
              Event Code *
            </Label>
            <div className="flex gap-2">
              <Input
                id="event-code"
                data-testid="event-code-input"
                value={form.code}
                onChange={(e) => setField("code", e.target.value.toUpperCase())}
                disabled={submitting}
                placeholder="DEMO2026"
                className={`${fieldClass} uppercase tracking-[0.15em]`}
              />
              <Button
                type="button"
                variant="outline"
                disabled={submitting}
                onClick={() => setField("code", generateEventCode())}
                className="h-11 shrink-0 rounded-none border-white/20 bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.15em] text-white hover:border-[#EAFF00] hover:text-[#EAFF00]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Generate
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Status
            </Label>
            <Select
              value={form.status}
              onValueChange={(v) => setField("status", v)}
              disabled={submitting}
            >
              <SelectTrigger
                data-testid="event-status-select"
                className="h-11 rounded-none border-white/20 bg-transparent font-mono text-sm text-white focus:ring-0 focus:ring-offset-0"
              >
                <SelectValue placeholder="Draft" />
              </SelectTrigger>
              <SelectContent className="rounded-none border-white/15 bg-[#0A0A0A] text-white">
                {EVENT_STATUSES.map((s) => (
                  <SelectItem
                    key={s}
                    value={s}
                    className="rounded-none font-mono text-sm focus:bg-[#EAFF00] focus:text-black"
                  >
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && (
            <div className="flex items-start gap-2 border border-[#FF3B30]/40 bg-[#FF3B30]/[0.08] px-3 py-2 font-mono text-xs text-[#FF3B30]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={submitting}
              onClick={() => onOpenChange(false)}
              className="h-11 rounded-none border-white/20 bg-transparent font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300 hover:border-white/40 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting || !form.name.trim() || !form.code.trim()}
              data-testid="event-form-submit"
              className="h-11 rounded-none bg-[#EAFF00] font-display text-xs font-black uppercase tracking-[0.2em] text-black transition-transform hover:bg-[#D4E600] active:scale-[0.98] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                </>
              ) : mode === "edit" ? (
                "Save changes"
              ) : (
                "Create event"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
