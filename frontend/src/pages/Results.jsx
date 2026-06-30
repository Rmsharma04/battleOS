import { Trophy } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function ResultsPage() {
  return (
    <div data-testid={PAGES.results} className="space-y-8">
      <PageHeader
        kicker="archive // results"
        title={<>Results<span className="block text-[#EAFF00]">// archive</span></>}
        description="Champions, runners-up, scorecards. Every battle, on the record."
      />

      <EmptyState
        code="0xRS-EMPTY"
        title="Archive is empty"
        description="No battles have concluded yet. Completed events will land here with full scorecards."
        icon={Trophy}
        cta="Open archive"
      />
    </div>
  );
}
