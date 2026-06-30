import { Gavel } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function JudgePage() {
  return (
    <div data-testid={PAGES.judge} className="space-y-8">
      <PageHeader
        kicker="role // judge"
        title={<>Judge<span className="block text-[#EAFF00]">// score</span></>}
        description="Your scoring sheet for the current round. Tap, score, advance."
      />

      <EmptyState
        code="0xJG-WAIT"
        title="Awaiting assignment"
        description="You'll see the active match here once an organizer adds you to a battle's judge panel."
        icon={Gavel}
        cta="Enter scoring"
      />
    </div>
  );
}
