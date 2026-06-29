import { Link } from "react-router-dom";
import { Swords, Users, Flame, ArrowUpRight } from "lucide-react";
import { PAGES } from "@/constants/testIds/nav";
import { Marquee } from "@/components/layout/Marquee";

const HERO_IMG =
  "https://images.pexels.com/photos/26870547/pexels-photo-26870547.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const tiles = [
  {
    to: "/battles",
    code: "01",
    title: "Battles",
    desc: "Arena module. Brackets, judges, runtime.",
    Icon: Swords,
  },
  {
    to: "/crews",
    code: "02",
    title: "Crews",
    desc: "Squad registry. Roster + reputation.",
    Icon: Users,
  },
  {
    to: "/profile",
    code: "03",
    title: "Identity",
    desc: "Your dancer card. Specs, style, signature.",
    Icon: Flame,
  },
];

export default function HomePage() {
  return (
    <div data-testid={PAGES.home} className="space-y-10">
      {/* HERO */}
      <section className="relative overflow-hidden border border-white/15 bg-[#0A0A0A] rise-in">
        <div className="grid grid-cols-1 md:grid-cols-5">
          <div className="relative md:col-span-3 p-6 sm:p-8 md:p-10">
            <div className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              <span className="inline-block h-1.5 w-1.5 bg-[#EAFF00] animate-pulse" />
              <span>system // booting v0.1</span>
            </div>

            <h1 className="font-display text-4xl font-black uppercase leading-[0.88] tracking-tighter text-white sm:text-5xl lg:text-6xl">
              The
              <br />
              operating
              <br />
              <span className="text-[#EAFF00]">system</span>
              <br />
              for dance
              <br />
              battles.
            </h1>

            <p className="mt-6 max-w-md font-mono text-sm leading-relaxed text-zinc-400">
              Cyphers, crews, judges, brackets — wired into a single mobile-first
              command surface. No spreadsheets. No clipboards. Just the battle.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/battles"
                className="group inline-flex h-11 items-center gap-2 border border-[#EAFF00] bg-[#EAFF00] px-5 font-display text-xs font-black uppercase tracking-[0.2em] text-black transition-all hover:-translate-y-[1px] hover:bg-white hover:border-white"
              >
                Enter the arena
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </Link>
              <Link
                to="/crews"
                className="inline-flex h-11 items-center gap-2 border border-white/20 px-5 font-display text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:border-[#EAFF00] hover:text-[#EAFF00]"
              >
                Browse crews
              </Link>
            </div>
          </div>

          <div className="relative md:col-span-2 min-h-[260px] md:min-h-[420px] border-t border-white/10 md:border-l md:border-t-0">
            <img
              src={HERO_IMG}
              alt="Dancer mid-freeze"
              className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-300">
              <span>// cypher_01.feed</span>
              <span className="text-[#EAFF00]">rec ●</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <Marquee
        words={["cypher", "battle", "bracket", "judge", "crew", "signal"]}
      />

      {/* MODULE TILES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
            Modules
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            03 / loaded
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-3">
          {tiles.map(({ to, code, title, desc, Icon }) => (
            <Link
              key={to}
              to={to}
              className="group relative bg-[#0A0A0A] p-6 transition-colors hover:bg-[#101010]"
            >
              <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                <span>module.{code}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 transition-all group-hover:rotate-45 group-hover:text-[#EAFF00]" />
              </div>
              <Icon
                className="mb-6 h-7 w-7 text-white transition-colors group-hover:text-[#EAFF00]"
                strokeWidth={1.4}
              />
              <h3 className="font-display text-2xl font-black uppercase leading-none tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-zinc-500">
                {desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* STATUS PANEL */}
      <section className="border border-white/15 bg-[#0A0A0A]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          <span>system.standby</span>
          <span className="text-[#EAFF00]">awaiting signal</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-white/10">
          {[
            { k: "cyphers", v: "00" },
            { k: "crews", v: "00" },
            { k: "judges", v: "00" },
          ].map(({ k, v }) => (
            <div key={k} className="px-5 py-6 text-center">
              <div className="font-display text-4xl font-black tabular-nums text-white sm:text-5xl">
                {v}
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                {k}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
