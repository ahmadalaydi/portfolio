"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

/** 0 = full dark, 1 = full light. */
export function applyThemeMix(t: number) {
  const root = document.documentElement;
  const light = t >= 0.5;
  // Background stays in the dark band (0–35%) or light band (75–100%), never mid-grey,
  // so text always has strong contrast against it.
  const tb = light ? 0.75 + (t - 0.5) * 0.5 : t * 0.7;
  root.style.setProperty("--t", t.toFixed(3));
  root.style.setProperty("--tb", tb.toFixed(3));
  root.style.setProperty("--ti", light ? "1" : "0");
  root.dataset.theme = t >= 0.5 ? "light" : "dark";
}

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

export function ThemeSlider() {
  const [t, setT] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--t"));
    setT(Number.isFinite(v) ? v : 0);
    const sync = (e: Event) => setT((e as CustomEvent<number>).detail);
    window.addEventListener("thememix", sync);
    return () => window.removeEventListener("thememix", sync);
  }, []);

  const update = useCallback((next: number) => {
    const v = Math.min(1, Math.max(0, next));
    setT(v);
    applyThemeMix(v);
    window.dispatchEvent(new CustomEvent("thememix", { detail: v }));
    try {
      localStorage.setItem("themeMix", String(v));
    } catch {}
  }, []);

  const fromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const thumb = 30;
    update((clientX - rect.left - thumb / 2) / (rect.width - thumb));
  };

  return (
    <div
      ref={trackRef}
      className="theme-slider"
      role="slider"
      tabIndex={0}
      aria-label="Theme: dark to light"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(t * 100)}
      aria-valuetext={t < 0.5 ? `Dark (${Math.round(t * 100)}% light)` : `Light (${Math.round(t * 100)}%)`}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 0.25 : 0.05;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") update(t + step);
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") update(t - step);
        else if (e.key === "Home") update(0);
        else if (e.key === "End") update(1);
        else return;
        e.preventDefault();
      }}
      style={{ ["--pos" as string]: t }}
    >
      <span className="theme-slider-fill" />
      <span className="theme-slider-thumb">
        <MorphIcon t={t} />
      </span>
    </div>
  );
}
