import { ClipboardList } from "lucide-react";
import { ModulePlaceholder } from "@/features/events/workspace/ModulePlaceholder";

export default function EventRegistrationPage() {
  return (
    <ModulePlaceholder
      code="0xREG-STANDBY"
      title="Registration"
      description="Check-in, walk-ups, and entrant grids will land here. Desk ops stay offline for this sprint."
      icon={ClipboardList}
    />
  );
}
