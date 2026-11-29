import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "flip" | "zoom";

/** Animates children in the first time they scroll into view. */
export default function Reveal({
  children, delay = 0, variant = "up", className = "",
}: { children: ReactNode; delay?: number; variant?: RevealVariant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal reveal-${variant} ${visible ? "visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
