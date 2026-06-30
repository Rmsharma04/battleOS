import { UserRoundCog } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function RegistrationDeskPage() {
  return (
    <div data-testid={PAGES.registration} className="space-y-8">
      <PageHeader
        kicker="role // registration desk"
        title={<>Registration<span className="block text-[#EAFF00]">// desk</span></>}
        description="Check dancers in, manage walk-ups, hand out crew tags."
      />

      <EmptyState
        code="0xRG-WAIT"
        title="No registrations yet"
        description="Walk-ups and pre-registered dancers will appear here once the registration module ships."
        icon={UserRoundCog}
        cta="Open desk"
      />
    </div>
  );
}
