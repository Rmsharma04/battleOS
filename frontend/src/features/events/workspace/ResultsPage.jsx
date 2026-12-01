import { Trophy } from "lucide-react";
import { ModulePlaceholder } from "@/features/events/workspace/ModulePlaceholder";

export default function EventResultsPage() {
  return (
    <ModulePlaceholder
      code="0xRES-STANDBY"
      title="Results"
      description="Bracket outcomes and podium archives will surface in this module after scoring ships."
      icon={Trophy}
    />
  );
}
