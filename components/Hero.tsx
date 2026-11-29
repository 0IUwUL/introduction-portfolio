import { ArrowDown, Mail, ExternalLink, Command } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { profile, skills } from "@/data";
import { useEffect, useRef } from "react";
import Typewriter from "./Typewriter";

const linkIcon = (label: string) =>
  ({ github: Github, linkedin: Linkedin, email: Mail })[label.toLowerCase()] ?? ExternalLink;

export default function Hero({ onOpenMenu }: { onOpenMenu: () => void }) {
  const stats = [
    { k: "stacks", v: skills.length },
    { k: "technologies", v: skills.reduce((n, s) => n + s.items.length, 0) },
    { k: "coffee", v: "∞" },
  ];

  // Parallax: text drifts up and fades, panel tilts away as you scroll past the hero
  const text = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        const t = y / window.innerHeight;
        if (text.current) {
          text.current.style.transform = `translateY(${y * -0.25}px)`;
          text.current.style.opacity = String(1 - t * 1.2);
        }
        if (panel.current) {
          panel.current.style.transform = `perspective(1000px) translateY(${y * -0.1}px) rotateX(${t * 25}deg) rotateY(${t * -15}deg) scale(${1 - t * 0.15})`;
          panel.current.style.opacity = String(1 - t);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section id="top" className="relative grid min-h-screen items-center gap-12 pt-24 pb-16 lg:grid-cols-[1.3fr_1fr]">
      <div ref={text} className="will-change-transform">
        <Badge variant="outline" className="animate-fade-up gap-2 border-ok/40 bg-ok/10 font-mono text-ok">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ok" />
          Available for work
        </Badge>

        <p className="mt-6 animate-fade-up font-mono text-sm text-muted-foreground [animation-delay:100ms]">
          <span className="text-neon">~/portfolio</span> $ whoami
        </p>
        <h1 className="mt-3 animate-fade-up text-5xl font-extrabold tracking-tight [animation-delay:150ms] sm:text-7xl">
          <span className="glitch text-glow" data-text={profile.name}>{profile.name}</span>
        </h1>
        <p className="mt-4 h-8 animate-fade-up font-mono text-lg [animation-delay:250ms] sm:text-2xl">
          <span className="text-neon-2">&gt;&gt; </span>
          <span className="text-gradient font-semibold"><Typewriter words={profile.roles} /></span>
        </p>
        <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-muted-foreground [animation-delay:350ms]">
          {profile.tagline}
        </p>

        <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:450ms]">
          {profile.links.map((l, i) => {
            const Icon = linkIcon(l.label);
            return (
              <Button
                key={l.label}
                asChild
                variant={i === 0 ? "default" : "outline"}
                className={i === 0
                  ? "font-mono shadow-[0_0_24px_-4px_var(--neon)] transition hover:-translate-y-0.5 hover:shadow-[0_0_32px_-2px_var(--neon)]"
                  : "border-neon/30 font-mono transition hover:-translate-y-0.5 hover:border-neon hover:text-neon"}
              >
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  <Icon /> {l.label}
                </a>
              </Button>
            );
          })}
          <Button variant="ghost" onClick={onOpenMenu} className="font-mono text-muted-foreground hover:text-neon">
            <Command /> Ctrl K
          </Button>
        </div>
      </div>

      {/* HUD system panel */}
      <div ref={panel} className="will-change-transform">
      <Card className="hud animate-fade-up gap-0 rounded-none border-neon/20 py-0 font-mono text-sm backdrop-blur-md [animation-delay:500ms]">
        <span aria-hidden className="sweep-line" />
        <div className="flex items-center justify-between border-b border-neon/15 px-5 py-3 text-xs text-muted-foreground">
          <span className="text-neon">SYS.PROFILE</span>
          <span>ID:0x{profile.name.length.toString(16).padStart(4, "0").toUpperCase()}</span>
        </div>
        <dl className="space-y-3 px-5 py-5">
          {[
            ["NAME", profile.name],
            ["ROLE", profile.title],
            ["STATUS", "● ONLINE"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-dashed border-neon/10 pb-2">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className={k === "STATUS" ? "text-ok" : "text-right text-foreground"}>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 border-t border-neon/15">
          {stats.map((s) => (
            <div key={s.k} className="border-r border-neon/15 px-3 py-4 text-center last:border-r-0">
              <div className="text-2xl font-bold text-neon text-glow">{s.v}</div>
              <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{s.k}</div>
            </div>
          ))}
        </div>
      </Card>
      </div>

      <a href="#skills" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] tracking-widest text-muted-foreground transition hover:text-neon sm:flex">
        SCROLL <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
