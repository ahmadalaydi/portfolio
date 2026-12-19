"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { applyThemeMix } from "@/lib/theme";
import { useLang } from "./LanguageProvider";

/** Moon at t=0 that morphs into a sun at t=1. */
function MorphIcon({ t }: { t: number }) {
  const maskId = useId();
  // The "bite" that carves the crescent slides away as t grows.
  const biteX = 17 + t * 14;
  const biteY = 7 - t * 10;
  const coreR = 7 - t * 2.6;
  const rays = Math.max(0, (t - 0.25) / 0.75);
  const sunColor = "#f5b301";
  const moonColor = "#cfe3ff";
  return (
    <svg viewBox="0 0 24 24" aria-hidden style={{ transform: `rotate(${t * 90}deg)` }}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <circle cx={biteX} cy={biteY} r="6.2" fill="black" />
        </mask>
      </defs>
      <circle
        cx="12"
        cy="12"
        r={coreR}
        fill={t >= 0.5 ? sunColor : moonColor}
        mask={`url(#${maskId})`}
        style={{ transition: "fill .25s ease" }}
      />
      <g
        stroke={sunColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity={rays}
        style={{ transformOrigin: "12px 12px", transform: `scale(${0.6 + rays * 0.4})` }}
      >
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <line
              key={i}
              x1={12 + Math.cos(a) * 8}
              y1={12 + Math.sin(a) * 8}
              x2={12 + Math.cos(a) * 10.5}
              y2={12 + Math.sin(a) * 10.5}
            />
          );
        })}
      </g>
    </svg>
  );
}

/** Theme toggle button: animates the moon/sun morph and the page colours between dark and light. */
export function ThemeSlider() {
  const { t: s } = useLang();
  const [t, setT] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--t"));
    setT(Number.isFinite(v) ? Math.round(v) : 0);
    const sync = (e: Event) => setT((e as CustomEvent<number>).detail);
    window.addEventListener("thememix", sync);
    return () => {
      window.removeEventListener("thememix", sync);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const apply = useCallback((v: number) => {
    setT(v);
    applyThemeMix(v);
    window.dispatchEvent(new CustomEvent("thememix", { detail: v }));
  }, []);

  const toggle = () => {
    const from = t;
    const to = t >= 0.5 ? 0 : 1;
    try {
      localStorage.setItem("themeMix", String(to));
    } catch {}
    cancelAnimationFrame(frame.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(to);
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 450);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      apply(from + (to - from) * eased);
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const isLight = t >= 0.5;
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={`${s.themeLabel}: ${isLight ? s.themeLight : s.themeDark}`}
      aria-pressed={isLight}
    >
      <MorphIcon t={t} />
    </button>
  );
}
