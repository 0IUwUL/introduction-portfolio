import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const sections = ["top", "skills"];

/** Right-edge HUD: depth gauge with section markers and a live scroll readout. */
export default function ScrollRail() {
  const fill = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  // Markers are evenly spaced; the fill moves piecewise between them so it reaches each marker as its section arrives.
  const marks = sections.map((_, i) => i / (sections.length - 1));

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      let prev = 0;
      const stops = sections.map((id) => {
        const el = document.getElementById(id);
        prev = Math.max(prev, Math.min(max, el ? el.offsetTop - 96 : 0)); // 96px = sections' scroll-mt-24, where a nav click lands
        return prev;
      });
      stops[stops.length - 1] = max; // last marker = bottom of page
      let p = 1;
      for (let i = 0; i < stops.length - 1; i++) {
        if (y < stops[i + 1]) {
          const span = stops[i + 1] - stops[i];
          p = (i + (span > 0 ? Math.max(0, y - stops[i]) / span : 1)) / (stops.length - 1);
          break;
        }
      }
      if (fill.current) fill.current.style.transform = `scaleY(${p})`;
      setPct(Math.round(p * 100));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return (
    <div aria-hidden className="fixed top-1/2 right-6 z-20 hidden h-[50vh] -translate-y-1/2 flex-col items-center gap-3 font-mono text-[10px] text-muted-foreground xl:flex">
      <span>SYS</span>
      <div className="relative w-px flex-1 bg-neon/15">
        <div ref={fill} className="absolute inset-0 origin-top bg-gradient-to-b from-neon to-neon-2 shadow-[0_0_8px_var(--neon)]" />
        {marks.map((m, i) => (
          <a
            key={sections[i]}
            href={`#${sections[i]}`}
            className={cn(
              "pointer-events-auto absolute left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition",
              pct / 100 >= m - 0.01 ? "border-neon bg-neon shadow-[0_0_10px_var(--neon)]" : "border-neon/40 bg-background",
            )}
            style={{ top: `${m * 100}%` }}
          />
        ))}
      </div>
      <span className="tabular-nums text-neon">{String(pct).padStart(3, "0")}%</span>
    </div>
  );
}
