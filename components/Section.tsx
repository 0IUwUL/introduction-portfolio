import type { ReactNode } from "react";
import Reveal from "./Reveal";
import Scramble from "./Scramble";

export default function Section({ id, num, title, children }: { id: string; num: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-24">
      <Reveal variant="left">
        <div className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] text-neon/70">[{num}] // SECTION</p>
          <h2 className="mt-2 flex items-center gap-4 font-mono text-2xl font-bold uppercase tracking-wider text-foreground sm:text-3xl">
            <span className="text-neon">&gt;</span>
            <Scramble text={title} />
            <span className="h-px flex-1 origin-left bg-gradient-to-r from-neon/50 via-neon-2/20 to-transparent" />
          </h2>
        </div>
      </Reveal>
      {children}
    </section>
  );
}
