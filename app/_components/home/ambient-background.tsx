"use client";

import { useEffect, useRef } from "react";

/**
 * Quiet, living background: two very soft colour washes drifting slowly,
 * a faint dot grid, and a gentle light that follows the cursor.
 * Kept subtle so the page still reads as clean editorial, not effects.
 */
export function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF9F6]"
      style={{ "--mx": "70vw", "--my": "20vh" } as React.CSSProperties}
    >
      <div className="ambient-dots absolute inset-0" />
      <div className="ambient-wash ambient-wash-gold" />
      <div className="ambient-wash ambient-wash-navy" />
      <div className="ambient-cursor absolute inset-0" />
    </div>
  );
}
