import { useEffect, useRef, useState } from "react";

const glyphs = "!<>-_\\/[]{}=+*^?#01ABCDEF";

/** "Decrypts" text from random glyphs the first time it scrolls into view. */
export default function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(text.replace(/\S/g, "_"));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let frame = 0;
      timer = setInterval(() => {
        frame++;
        const solved = Math.floor(frame / 2);
        setOut(
          text.split("").map((c, i) =>
            c === " " || i < solved ? c : glyphs[Math.floor(Math.random() * glyphs.length)],
          ).join(""),
        );
        if (solved >= text.length) clearInterval(timer);
      }, 35);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [text]);

  return <span ref={ref} className={className} aria-label={text}>{out}</span>;
}
