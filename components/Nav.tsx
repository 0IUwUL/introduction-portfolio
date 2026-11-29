import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data";
import { cn } from "@/lib/utils";

const items = ["skills"];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  return now;
}

export default function Nav({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const now = useClock();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      const current = items.findLast((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < window.innerHeight / 3;
      });
      setActive(current ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = profile.name.split(" ").map((w) => w[0]).join("");

  return (
    <header className={cn("fixed inset-x-0 top-0 z-30 transition-all duration-300", scrolled && "border-b bg-background/70 backdrop-blur-xl")}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-3 font-mono font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-neon/40 bg-neon/10 text-neon transition group-hover:shadow-[0_0_16px_var(--neon)]">
            {initials}
          </span>
          <span className="hidden text-xs leading-tight text-muted-foreground md:block">
            <span className="flex items-center gap-1.5 text-ok"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ok" />SYSTEM ONLINE</span>
            {now.toISOString().slice(11, 19)} UTC
          </span>
        </a>

        <ul className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider sm:gap-2">
          {items.map((id, n) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={cn(
                  "rounded px-2 py-1.5 transition sm:px-3",
                  active === id ? "bg-neon/10 text-neon" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="hidden opacity-60 sm:inline">0{n + 1}/</span>{id}
              </a>
            </li>
          ))}
        </ul>

        <Button variant="outline" size="sm" onClick={onOpenMenu} className="hidden gap-2 border-neon/30 font-mono text-xs text-muted-foreground hover:border-neon hover:text-neon sm:flex">
          <Command className="size-3.5" /> K
        </Button>
      </nav>
      {/* scroll progress */}
      <div className="h-px origin-left bg-gradient-to-r from-neon to-neon-2" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
