import { Settings } from "lucide-react";
import { ModulePlaceholder } from "@/features/events/workspace/ModulePlaceholder";

export default function EventSettingsPage() {
  return (
    <ModulePlaceholder
      code="0xCFG-STANDBY"
      title="Settings"
      description="Event-level configuration, staff seats, and operational toggles will live here."
      icon={Settings}
    />
  );
}
