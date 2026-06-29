import { Swords } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function BattlesPage() {
  return (
    <div data-testid={PAGES.battles} className="space-y-8">
      <PageHeader
        kicker="module.01 // arena"
        title={
          <>
            Battles
            <span className="block text-[#EAFF00]">// ignite</span>
          </>
        }
        description="Spin up cyphers, draft brackets, route judges. The full battle stack — once it lands."
      />

      <EmptyState
        code="0xB4-EMPTY"
        title="No battles found"
        description="The arena is empty. Initiate a new battle sequence to populate the grid. (Coming online in the next build.)"
        icon={Swords}
        cta="Create battle"
      />
    </div>
  );
}
