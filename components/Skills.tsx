import { useState } from "react";
import { Cloud, Database, Layers, Monitor, MessagesSquare, Server, Wrench, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import Section from "./Section";
import Reveal from "./Reveal";
import { skills, type StackIcon } from "@/data";
import { cn } from "@/lib/utils";

const icons: Record<StackIcon, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  cloud: Cloud,
  messaging: MessagesSquare,
  data: Database,
  tools: Wrench,
};

const pad = (n: number) => String(n).padStart(2, "0");
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const total = skills.reduce((n, s) => n + s.items.length, 0);

export default function Skills() {
  const [filter, setFilter] = useState<string | null>(null); // null = all modules
  const shown = filter ? skills.filter((s) => s.category === filter) : skills;

  return (
    <Section id="skills" num="01" title="Tech_stack">
      {/* Summary + filter bar */}
      <Reveal variant="up">
        <div className="mb-8 flex flex-col gap-4 border border-neon/15 bg-background/40 px-4 py-3 font-mono text-xs backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
          <p className="text-muted-foreground">
            <span className="text-neon">$</span> stack --list{" "}
            <span className="text-foreground">{skills.length}</span> modules ·{" "}
            <span className="text-foreground">{total}</span> packages loaded
            <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-blink bg-neon" />
          </p>
          <div role="tablist" aria-label="Filter tech stack" className="flex flex-wrap gap-1.5">
            {[{ category: null as string | null, icon: null as StackIcon | null, n: total }, ...skills.map((s) => ({ category: s.category, icon: s.icon, n: s.items.length }))].map(
              ({ category, icon, n }) => {
                const Icon = icon ? icons[icon] : Layers;
                const active = filter === category;
                return (
                  <button
                    key={category ?? "all"}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(category)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-sm border px-2.5 py-1 uppercase tracking-wider transition",
                      active
                        ? "border-neon bg-neon/15 text-neon shadow-[0_0_14px_-4px_var(--neon)]"
                        : "border-neon/15 text-muted-foreground hover:border-neon/50 hover:text-foreground",
                    )}
                  >
                    <Icon className="size-3.5" />
                    {category ?? "All"}
                    <span className="opacity-50">{pad(n)}</span>
                  </button>
                );
              },
            )}
          </div>
        </div>
      </Reveal>

      {/* Module cards */}
      <div className={cn("grid gap-5", filter ? "max-w-2xl" : "sm:grid-cols-2 lg:grid-cols-3")}>
        {shown.map((s) => {
          const Icon = icons[s.icon];
          const idx = skills.indexOf(s);
          return (
            <Reveal key={s.category} variant="flip" delay={(idx % 3) * 120} className="h-full">
              <Card className="hud group h-full gap-0 rounded-none border-neon/15 py-0 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-neon/40 hover:shadow-[0_0_40px_-12px_var(--neon)]">
                <span aria-hidden className="sweep-line" />

                {/* Header */}
                <div className="flex items-center gap-3 border-b border-neon/15 px-5 py-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border border-neon/30 bg-neon/10 text-neon transition group-hover:shadow-[0_0_18px_var(--neon)]">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">MODULE.{pad(idx + 1)}</p>
                    <h3 className="truncate font-mono text-base font-semibold uppercase tracking-wider transition group-hover:text-neon">{s.category}</h3>
                  </div>
                  <span className="font-mono text-2xl font-bold tabular-nums text-neon/80 text-glow">{pad(s.items.length)}</span>
                </div>

                {/* Terminal listing */}
                <div className="px-5 py-4 font-mono text-xs">
                  <p className="mb-3 text-muted-foreground">
                    <span className="text-neon">~/stack/{slug(s.category)}</span> $ ls
                  </p>
                  <ul className={cn("grid gap-x-4 gap-y-1.5", filter ? "sm:grid-cols-3" : "grid-cols-2")}>
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 truncate text-foreground/90 transition hover:translate-x-0.5 hover:text-neon"
                      >
                        <span className="text-neon/50">▸</span>
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
