import { useEffect, useRef } from "react";

/** Fixed backdrop: drifting grid, glow orbs, cursor spotlight, scanlines. */
export default function Background() {
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      spot.current?.style.setProperty("background", `radial-gradient(500px circle at ${e.clientX}px ${e.clientY}px, color-mix(in oklch, var(--neon) 8%, transparent), transparent 70%)`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 animate-grid" />
      <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-neon/15 blur-[120px]" />
      <div className="absolute top-1/2 -right-40 h-[28rem] w-[28rem] rounded-full bg-neon-2/15 blur-[120px]" />
      <div ref={spot} className="absolute inset-0" />
      <div className="scanlines absolute inset-0 opacity-40" />
      <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-neon/[0.04] to-transparent" />
    </div>
  );
}
