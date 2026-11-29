import { useEffect, useState } from "react";
import { profile } from "@/data";

const lines = [
  "BIOS v2.0.26 ........................ OK",
  "Mounting /dev/portfolio ............. OK",
  "Loading modules [react, tailwind] ... OK",
  `Authenticating ${profile.name} ...... OK`,
  "Launching interface ...",
];

/** Short boot-sequence overlay shown once per session. Click or any key skips it. */
export default function BootScreen() {
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(() => {
    try { return sessionStorage.getItem("booted") === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch { return false; }
  });

  useEffect(() => {
    if (done) return;
    const finish = () => { setDone(true); try { sessionStorage.setItem("booted", "1"); } catch { /* ignore */ } };
    const t = setInterval(() => setShown((n) => n + 1), 180);
    const end = setTimeout(finish, lines.length * 180 + 500);
    window.addEventListener("keydown", finish);
    window.addEventListener("pointerdown", finish);
    return () => {
      clearInterval(t); clearTimeout(end);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, [done]);

  if (done) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="w-full max-w-lg px-6 font-mono text-sm">
        {lines.slice(0, shown).map((l, i) => (
          <p key={i} className="animate-in fade-in slide-in-from-left-2 text-muted-foreground">
            <span className="text-neon">[{String(i).padStart(2, "0")}]</span> {l.replace("OK", "")}
            {l.endsWith("OK") && <span className="text-ok">OK</span>}
          </p>
        ))}
        <div className="mt-6 h-1 overflow-hidden rounded bg-muted">
          <div className="h-full bg-neon shadow-[0_0_12px_var(--neon)] transition-all duration-200" style={{ width: `${Math.min(100, (shown / lines.length) * 100)}%` }} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground/60">press any key to skip</p>
      </div>
    </div>
  );
}
