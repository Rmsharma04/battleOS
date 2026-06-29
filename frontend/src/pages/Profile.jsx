import { User } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { PAGES } from "@/constants/testIds/nav";

export default function ProfilePage() {
  return (
    <div data-testid={PAGES.profile} className="space-y-8">
      <PageHeader
        kicker="module.03 // identity"
        title={
          <>
            Profile
            <span className="block text-[#EAFF00]">// signature</span>
          </>
        }
        description="Your dancer card. Style tags, reps, signature moves and battle history — all in one block."
      />

      <EmptyState
        code="0xF0-GHOST"
        title="Ghost in the machine"
        description="Identity not established. Update your profile parameters once auth comes online."
        icon={User}
        cta="Initialize identity"
      />
    </div>
  );
}
