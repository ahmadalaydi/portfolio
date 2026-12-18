"use client";

import { useState } from "react";

type Props = {
  name: string;
  /** Devicon path, e.g. "docker/docker-original". */
  icon?: string;
  mark: string;
  color: string;
  /** Tile background behind the logo (for logos drawn in white). */
  tile?: string;
};

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

/** Real logo from Devicon; falls back to the colored text badge if it can't load. */
export function TechIcon({ name, icon, mark, color, tile }: Props) {
  const [failed, setFailed] = useState(false);

  if (!icon || failed) {
    return (
      <span className="mark" style={{ background: color }} aria-hidden>
        {mark}
      </span>
    );
  }

  return (
    <span className="mark mark-logo" style={tile ? { background: tile } : undefined} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={icon.startsWith("/") || icon.startsWith("http") ? icon : `${DEVICON}/${icon}.svg`} alt="" width={24} height={24} loading="lazy" onError={() => setFailed(true)} title={name} />
    </span>
  );
}
