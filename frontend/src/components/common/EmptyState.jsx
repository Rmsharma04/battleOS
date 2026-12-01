import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PAGES } from "@/constants/testIds/nav";

/**
 * EmptyState — brutalist empty state card with terminal-style description and
 * an optional primary CTA. Used on every foundation page.
 */
export const EmptyState = ({
  code = "0x00",
  title,
  description,
  icon: Icon,
  cta,
  onCta,
  className,
}) => {
  const interactive = typeof onCta === "function";

  return (
    <section
      data-testid={PAGES.emptyState}
      className={cn(
        "relative overflow-hidden border border-white/15 bg-[#0A0A0A] p-8 sm:p-12 rise-in",
        className
      )}
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      {/* corner ticks */}
      <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-[#EAFF00]" />
      <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-[#EAFF00]" />
      <span className="absolute left-0 bottom-0 h-3 w-3 border-l border-b border-[#EAFF00]" />
      <span className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-[#EAFF00]" />

      <div className="relative flex flex-col items-start gap-6">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span className="inline-block h-1.5 w-1.5 bg-[#EAFF00] animate-pulse" />
          <span>signal // {code}</span>
        </div>

        {Icon && (
          <div className="flex h-14 w-14 items-center justify-center border border-white/15 bg-black">
            <Icon className="h-7 w-7 text-[#EAFF00]" strokeWidth={1.5} />
          </div>
        )}

        <h2 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-4xl">
          {title}
        </h2>

        <p className="max-w-md font-mono text-sm leading-relaxed text-zinc-400">
          {description}
        </p>

        {cta && (
          <Button
            data-testid={PAGES.primaryCta}
            type="button"
            disabled={!interactive}
            onClick={interactive ? onCta : undefined}
            className="mt-2 h-11 rounded-none bg-[#EAFF00] px-6 font-display text-xs font-black uppercase tracking-[0.2em] text-black transition-transform hover:bg-[#D4E600] active:scale-[0.98] disabled:opacity-60"
          >
            {cta}
            {!interactive && (
              <span className="ml-2 font-mono text-[10px] opacity-70">// soon</span>
            )}
          </Button>
        )}
      </div>
    </section>
  );
};

export default EmptyState;
