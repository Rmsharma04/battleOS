export const EVENT_STATUSES = [
  "Draft",
  "Registration Open",
  "Live",
  "Completed",
  "Archived",
];

/** Status → accent styles (BattleOS palette). */
export const STATUS_STYLES = {
  Draft: {
    text: "text-zinc-300",
    border: "border-zinc-500/50",
    bg: "bg-zinc-500/10",
    dot: "bg-zinc-400",
  },
  "Registration Open": {
    text: "text-[#EAFF00]",
    border: "border-[#EAFF00]/40",
    bg: "bg-[#EAFF00]/10",
    dot: "bg-[#EAFF00]",
  },
  Live: {
    text: "text-[#FF3B30]",
    border: "border-[#FF3B30]/50",
    bg: "bg-[#FF3B30]/10",
    dot: "bg-[#FF3B30]",
  },
  Completed: {
    text: "text-sky-300",
    border: "border-sky-400/40",
    bg: "bg-sky-400/10",
    dot: "bg-sky-400",
  },
  Archived: {
    text: "text-zinc-500",
    border: "border-white/10",
    bg: "bg-white/[0.03]",
    dot: "bg-zinc-600",
  },
};

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateEventCode() {
  let suffix = "";
  for (let i = 0; i < 5; i += 1) {
    suffix += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return `BTL${suffix}`;
}

export function formatEventDate(value) {
  if (!value) return "—";
  try {
    const d = new Date(`${value}T00:00:00`);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return value;
  }
}

export function formatUpdatedAt(value) {
  if (!value) return "—";
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}
