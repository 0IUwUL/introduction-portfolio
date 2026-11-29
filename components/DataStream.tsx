import { useEffect, useRef } from "react";

/**
 * Faint falling columns of hex glyphs behind the page. They speed up and brighten
 * with scroll velocity, so scrolling fast "boosts" the stream.
 */
export default function DataStream() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const size = 14;
    const chars = "0123456789ABCDEF<>/{}";
    let cols: number[] = [];
    let boost = 0;
    let lastY = window.scrollY;
    let raf = 0;

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
      cols = Array.from({ length: Math.ceil(c.width / (size * 2)) }, () => Math.random() * -c.height);
    };
    const onScroll = () => {
      boost = Math.min(boost + Math.abs(window.scrollY - lastY) * 0.08, 14);
      lastY = window.scrollY;
    };

    const tick = () => {
      ctx.fillStyle = "rgba(11, 14, 24, 0.18)"; // fade previous frame -> trails
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.font = `${size}px JetBrains Mono, monospace`;
      const neon = 0.12 + boost * 0.025;
      cols.forEach((y, i) => {
        ctx.fillStyle = Math.random() > 0.96 ? `rgba(167,139,250,${neon + 0.1})` : `rgba(34,211,238,${neon})`;
        ctx.fillText(chars[(Math.random() * chars.length) | 0], i * size * 2, y);
        cols[i] = y > c.height + Math.random() * 2000 ? 0 : y + 1.2 + boost;
      });
      boost *= 0.92;
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 -z-10 opacity-60" />;
}
