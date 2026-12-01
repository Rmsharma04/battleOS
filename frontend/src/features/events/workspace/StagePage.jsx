import { Mic2 } from "lucide-react";
import { ModulePlaceholder } from "@/features/events/workspace/ModulePlaceholder";

export default function EventStagePage() {
  return (
    <ModulePlaceholder
      code="0xSTG-STANDBY"
      title="Stage"
      description="Emcee runtime, current match, and advance controls will run from this module."
      icon={Mic2}
    />
  );
}
