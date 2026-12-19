"use client";

import { useLang } from "./LanguageProvider";

export function HeroScene() {
  const { t } = useLang();
  return (
    // Illustration keeps a left-to-right layout in both languages.
    <div className="scene" aria-hidden="true" dir="ltr">
      <div className="scene-orb" />
      <svg className="scene-traces" viewBox="0 0 640 560">
        {/* Static circuit lines, plus a dashed copy on top that "flows" along them */}
        <g className="trace-lines">
          <path d="M20 460 H180 V390 H300" />
          <path d="M40 500 H240 V440 H420 V500 H620" />
          <path d="M80 80 H200 V150 H320" />
          <path d="M520 70 H600 V160" />
          <path d="M430 500 H560 V430" />
        </g>
        <g className="trace-flow">
          <path d="M20 460 H180 V390 H300" />
          <path d="M40 500 H240 V440 H420 V500 H620" />
          <path d="M80 80 H200 V150 H320" />
          <path d="M520 70 H600 V160" />
          <path d="M430 500 H560 V430" />
        </g>
        <g className="trace-nodes">
          <circle cx="180" cy="390" r="3.5" />
          <circle cx="300" cy="390" r="3.5" />
          <circle cx="240" cy="440" r="3.5" />
          <circle cx="420" cy="440" r="3.5" />
          <circle cx="200" cy="150" r="3.5" />
          <circle cx="560" cy="430" r="3.5" />
        </g>
      </svg>

      <article className="chip chip-cluster">
        <span className="chip-kicker">{t.sceneCluster}</span>
        <ClusterMini />
      </article>

      <article className="chip chip-bus">
        <span className="chip-kicker">{t.sceneBus}</span>
        <strong>Kafka / RabbitMQ</strong>
        <MiniSpark />
      </article>

      <div className="rig">
        <svg className="cloud" viewBox="0 0 280 170">
          <defs>
            <filter id="cloudGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g className="cloud-shape" filter="url(#cloudGlow)">
            <ellipse cx="140" cy="78" rx="62" ry="46" />
            <ellipse cx="92" cy="92" rx="48" ry="36" />
            <ellipse cx="188" cy="94" rx="50" ry="34" />
          </g>
          <g className="cloud-links">
            <path d="M70 96 108 70 140 96 176 68 214 98" />
            <path d="M108 70 116 112M140 96V124M176 68 168 116" />
          </g>
          <g className="cloud-nodes">
            <circle cx="108" cy="70" r="3.5" />
            <circle cx="140" cy="96" r="3.5" />
            <circle cx="176" cy="68" r="3.5" />
            <circle cx="116" cy="112" r="3" />
            <circle cx="168" cy="116" r="3" />
          </g>
        </svg>
        <div className="rack">
          {[0, 1, 2].map((unit) => (
            <div className="unit" key={unit} style={{ ["--i" as string]: unit }}>
              <span className="bays">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="vent" />
              <span className="led" />
            </div>
          ))}
        </div>
        <div className="rig-shadow" />
      </div>

      <article className="chip chip-redis">
        <span className="chip-kicker">{t.sceneCache}</span>
        <div className="hit">
          <span>{t.sceneHitRate}</span>
          <strong>98.6%</strong>
        </div>
        <div className="hit-track">
          <div className="hit-bar" />
        </div>
      </article>

      <ul className="status-row">
        {t.sceneStatus.map((label, i) => (
          <li key={i}>
            <i className={i === 0 ? "dot dot-live" : "dot"} /> {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClusterMini() {
  return (
    <svg viewBox="0 0 120 56" className="mini-cluster">
      <path className="mini-link" d="M26 28h24M70 28h24" />
      <rect className="mini-node" x="4" y="16" width="22" height="24" rx="5" />
      <circle className="mini-hub" cx="60" cy="28" r="10" />
      <rect className="mini-node" x="94" y="16" width="22" height="24" rx="5" />
      {/* Packets travelling between services */}
      <circle className="mini-packet" r="2.6" cx="26" cy="28" />
      <circle className="mini-packet mini-packet-back" r="2.6" cx="94" cy="28" />
    </svg>
  );
}

function MiniSpark() {
  return (
    <svg viewBox="0 0 140 36" className="mini-spark">
      <path className="spark-path" d="M2 28 C 24 26, 32 10, 52 12 S 84 30, 138 6" />
      <circle className="spark-head" r="3.2" />
    </svg>
  );
}
