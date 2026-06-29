import { Users } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function CrewsPage() {
  return (
    <div data-testid={PAGES.crews} className="space-y-8">
      <PageHeader
        kicker="module.02 // registry"
        title={
          <>
            Crews
            <span className="block text-[#EAFF00]">// assemble</span>
          </>
        }
        description="Form a squad, sync rosters, track reputation across cyphers and city scenes."
      />

      <EmptyState
        code="0xC0-EMPTY"
        title="Crew registry empty"
        description="No squads detected. Form a crew or sync with existing units once the module ships."
        icon={Users}
        cta="Form a crew"
      />
    </div>
  );
}
