import { Gavel } from "lucide-react";
import { ModulePlaceholder } from "@/features/events/workspace/ModulePlaceholder";

export default function EventJudgesPage() {
  return (
    <ModulePlaceholder
      code="0xJDG-STANDBY"
      title="Judges"
      description="Scoring sheets and judge assignments will appear here once the panel goes live."
      icon={Gavel}
    />
  );
}
