import { Mic } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function EmceePage() {
  return (
    <div data-testid={PAGES.emcee} className="space-y-8">
      <PageHeader
        kicker="role // emcee"
        title={<>Emcee<span className="block text-[#EAFF00]">// stage</span></>}
        description="Run the floor. Announce match-ups, queue dancers, drop the next round."
      />

      <EmptyState
        code="0xMC-IDLE"
        title="Mic on standby"
        description="The stage controls will activate once a battle is live."
        icon={Mic}
        cta="Open run-of-show"
      />
    </div>
  );
}
