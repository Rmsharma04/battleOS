import { cn } from "@/lib/utils";

/**
 * Brutalist marquee strip. Pass an array of words; they will be repeated and
 * scrolled horizontally. Use as section divider.
 */
export const Marquee = ({ words = [], className, separator = "//" }) => {
  const stream = [...words, ...words, ...words, ...words];
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-white/10 bg-black",
        className
      )}
    >
      <div className="flex whitespace-nowrap animate-marquee font-display text-2xl font-black uppercase tracking-tight py-3 sm:text-3xl">
        {stream.map((w, i) => (
          <span key={i} className="mx-6 flex items-center gap-6">
            <span className={i % 3 === 1 ? "text-[#EAFF00]" : "text-white"}>{w}</span>
            <span className="text-zinc-700">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
