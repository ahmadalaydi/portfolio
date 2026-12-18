export function Sparkline({ trend = "up" }: { trend?: "up" | "down" }) {
  const d =
    trend === "down"
      ? "M2 16 C 36 14, 58 36, 96 48 S 160 86, 236 98"
      : "M2 98 C 40 92, 64 60, 108 46 S 176 18, 236 10";

  return (
    <svg className="spark" viewBox="0 0 240 112" role="img" aria-label={trend === "down" ? "Latency falling over time" : "Throughput rising over time"}>
      <path d={`${d} V112 H2 Z`} className="spark-fill" />
      <path d={d} className="spark-line" />
    </svg>
  );
}

export function ClusterGlyph() {
  return (
    <svg className="cluster-glyph" viewBox="0 0 220 140" aria-hidden>
      <g className="glyph-lines">
        <path d="M110 28 62 56M110 28l48 28M62 56v36M158 56v36M62 92l48 24M158 92l-48 24M110 70v46" />
      </g>
      <g className="glyph-nodes">
        <circle cx="110" cy="24" r="8" />
        <circle cx="58" cy="56" r="8" />
        <circle cx="162" cy="56" r="8" />
        <circle cx="110" cy="70" r="10" />
        <circle cx="58" cy="96" r="8" />
        <circle cx="162" cy="96" r="8" />
        <circle cx="110" cy="120" r="8" />
      </g>
    </svg>
  );
}

export function GatewayDiagram() {
  return (
    <svg className="gateway" viewBox="0 0 640 280" role="img" aria-label="Clients publish through microservices into Kafka. Redis caches reads. .NET services run on Kubernetes.">
      <defs>
        <linearGradient id="wire" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#146684" />
          <stop offset="1" stopColor="#79f3ff" />
        </linearGradient>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L7 3 L0 6 Z" fill="#8cf6ff" />
        </marker>
      </defs>
      <g fill="none" stroke="url(#wire)" strokeWidth="1.6" markerEnd="url(#arrow)">
        <path d="M128 124 H168" />
        <path d="M292 108 H338" />
        <path d="M452 112 H486" />
        <path d="M398 156 V188" />
        <path d="M548 150 V176" />
      </g>
      <g className="g-node">
        <rect x="16" y="92" width="112" height="64" rx="14" />
        <text x="72" y="128">Client</text>
      </g>
      <g className="g-node">
        <rect x="168" y="48" width="124" height="128" rx="14" />
        <text x="230" y="78">Services</text>
        <circle cx="206" cy="112" r="7" className="g-dot" />
        <circle cx="230" cy="112" r="7" className="g-dot" />
        <circle cx="254" cy="112" r="7" className="g-dot" />
        <circle cx="218" cy="140" r="7" className="g-dot" />
        <circle cx="242" cy="140" r="7" className="g-dot" />
      </g>
      <g className="g-node g-node-hot">
        <rect x="338" y="78" width="114" height="68" rx="14" />
        <text x="395" y="108">Kafka</text>
        <text x="395" y="128" className="g-sub">Event stream</text>
      </g>
      <g className="g-node">
        <rect x="338" y="188" width="114" height="60" rx="14" />
        <text x="395" y="222">Redis</text>
      </g>
      <g className="g-node g-node-hot">
        <rect x="486" y="58" width="132" height="84" rx="14" />
        <text x="552" y="96">.NET</text>
        <text x="552" y="116" className="g-sub">Services</text>
      </g>
      <g className="g-node">
        <rect x="492" y="176" width="120" height="60" rx="14" />
        <text x="552" y="210">Kubernetes</text>
      </g>
    </svg>
  );
}
