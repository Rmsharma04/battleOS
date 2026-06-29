import { Settings as SettingsIcon, Bell, Globe, Moon, Database } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { PAGES } from "@/constants/testIds/nav";
import { isSupabaseConfigured } from "@/lib/supabase";

const rows = [
  { Icon: Bell, label: "Notifications", value: "default" },
  { Icon: Globe, label: "Language", value: "en-US" },
  { Icon: Moon, label: "Theme", value: "dark · OS" },
  {
    Icon: Database,
    label: "Supabase",
    value: isSupabaseConfigured ? "connected" : "not configured",
  },
];

export default function SettingsPage() {
  return (
    <div data-testid={PAGES.settings} className="space-y-8">
      <PageHeader
        kicker="module.04 // config"
        title={
          <>
            System
            <span className="block text-[#EAFF00]">// config</span>
          </>
        }
        description="All parameters at default. Adjust OS preferences once the modules go live."
      />

      <section className="border border-white/15 bg-[#0A0A0A]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="flex items-center gap-2">
            <SettingsIcon className="h-3 w-3 text-[#EAFF00]" /> preferences
          </span>
          <span>read · only</span>
        </div>

        <ul className="divide-y divide-white/10">
          {rows.map(({ Icon, label, value }) => (
            <li
              key={label}
              className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-white/[0.02]"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-zinc-400" strokeWidth={1.6} />
                <span className="font-mono text-sm text-white">{label}</span>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                {value}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="border border-dashed border-white/15 bg-[#0A0A0A]/60 p-5">
        <p className="font-mono text-xs leading-relaxed text-zinc-500">
          <span className="text-[#EAFF00]">// note</span> — settings are scaffolded.
          Wire real persistence once Supabase tables are defined.
        </p>
      </div>
    </div>
  );
}
