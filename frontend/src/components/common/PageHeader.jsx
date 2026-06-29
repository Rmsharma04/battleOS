import { cn } from "@/lib/utils";

/**
 * PageHeader — small breadcrumb-style header used on every page.
 */
export const PageHeader = ({ kicker, title, description, className }) => {
  return (
    <header className={cn("mb-8 rise-in", className)}>
      <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
        <span className="inline-block h-px w-6 bg-[#EAFF00]" />
        <span>{kicker}</span>
      </div>
      <h1 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-tighter text-white sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-xl font-mono text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      )}
    </header>
  );
};

export default PageHeader;
