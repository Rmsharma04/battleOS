import { cn } from "@/lib/utils";
import { STATUS_STYLES } from "@/features/events/constants";

export function EventStatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Draft;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
        style.border,
        style.bg,
        style.text,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0", style.dot)} />
      {status}
    </span>
  );
}
