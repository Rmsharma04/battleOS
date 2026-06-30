import { LayoutDashboard } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function AdminDashboardPage() {
  return (
    <div data-testid={PAGES.admin} className="space-y-8">
      <PageHeader
        kicker="role // organizer"
        title={<>Admin<span className="block text-[#EAFF00]">// dashboard</span></>}
        description="Mission control for the battle. Configure brackets, judges and runtime once modules go live."
      />

      <EmptyState
        code="0xAD-EMPTY"
        title="No active battle"
        description="Spin up an event from this dashboard to populate the operational grid."
        icon={LayoutDashboard}
        cta="Create battle"
      />
    </div>
  );
}
