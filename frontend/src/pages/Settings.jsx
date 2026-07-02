import { Settings as SettingsIcon, Bell, Globe, Moon, Database, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { PAGES } from "@/constants/testIds/nav";
import { useSupabaseStatus } from "@/hooks/useSupabaseStatus";

const STATUS_VIEW = {
  idle:           { label: "initializing",     dot: "bg-zinc-500",  text: "text-zinc-400" },
  checking:       { label: "checking",         dot: "bg-zinc-300 animate-pulse", text: "text-zinc-300" },
  missing_env:    { label: "not configured",   dot: "bg-zinc-500",  text: "text-zinc-400" },
  connected:      { label: "connected",        dot: "bg-[#EAFF00]", text: "text-[#EAFF00]" },
  schema_missing: { label: "schema missing",   dot: "bg-[#FF3B30] animate-pulse", text: "text-[#FF3B30]" },
  unreachable:    { label: "unreachable",      dot: "bg-[#FF3B30]", text: "text-[#FF3B30]" },
};

export default function SettingsPage() {
  const { status, detail } = useSupabaseStatus();
  const view = STATUS_VIEW[status] ?? STATUS_VIEW.idle;

  const rows = [
    { Icon: Bell,   label: "Notifications", value: "default" },
    { Icon: Globe,  label: "Language",      value: "en-US" },
    { Icon: Moon,   label: "Theme",         value: "dark · OS" },
  ];

  return (
    <div data-testid={PAGES.settings} className="space-y-8">
      <PageHeader
        kicker="module.04 // config"
        title={<>System<span className="block text-[#EAFF00]">// config</span></>}
        description="All parameters at default. Adjust OS preferences once the modules go live."
      />

      {/* Supabase status block */}
      <section
        data-testid="supabase-status-card"
        className="border border-white/15 bg-[#0A0A0A]"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="flex items-center gap-2">
            <Database className="h-3 w-3 text-[#EAFF00]" /> supabase
          </span>
          <span className={`flex items-center gap-2 ${view.text}`}>
            <span className={`inline-block h-1.5 w-1.5 ${view.dot}`} />
            {view.label}
          </span>
        </div>

        <div className="space-y-4 px-5 py-5">
          <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">project</div>
              <div className="mt-1 text-white truncate">hathejywizgwplqoqpxy</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">key</div>
              <div className="mt-1 text-white truncate">sb_publishable_…HVF</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">probe</div>
              <div className="mt-1 flex items-center gap-1.5 text-white">
                {status === "checking" && <Loader2 className="h-3 w-3 animate-spin" />}
                {status === "connected" && <CheckCircle2 className="h-3 w-3 text-[#EAFF00]" />}
                {(status === "schema_missing" || status === "unreachable") && (
                  <AlertTriangle className="h-3 w-3 text-[#FF3B30]" />
                )}
                <span className="truncate">{detail || "—"}</span>
              </div>
            </div>
          </div>

          {status === "schema_missing" && (
            <div
              data-testid="schema-missing-callout"
              className="border border-[#FF3B30]/40 bg-[#FF3B30]/[0.06] p-4"
            >
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF3B30]">
                <AlertTriangle className="h-3.5 w-3.5" /> action required
              </div>
              <p className="font-mono text-xs leading-relaxed text-zinc-300">
                Project reachable, but BattleOS tables are not yet created. Open the SQL
                editor and run{" "}
                <span className="text-[#EAFF00]">supabase/migrations/0001_init.sql</span>.
              </p>
              <a
                href="https://supabase.com/dashboard/project/hathejywizgwplqoqpxy/sql/new"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex h-9 items-center gap-2 border border-[#EAFF00] bg-[#EAFF00] px-4 font-display text-[10px] font-black uppercase tracking-[0.2em] text-black transition-colors hover:bg-white hover:border-white"
              >
                Open SQL editor →
              </a>
            </div>
          )}

          {status === "connected" && (
            <div className="border border-[#EAFF00]/30 bg-[#EAFF00]/[0.05] p-4 font-mono text-xs leading-relaxed text-zinc-300">
              <span className="text-[#EAFF00]">// ok</span> — schema present. BattleOS is
              wired to Supabase and ready for the first feature slice.
            </div>
          )}
        </div>
      </section>

      {/* Preferences */}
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
    </div>
  );
}
