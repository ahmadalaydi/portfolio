import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07131c",
          color: "#f4fbff",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, color: "#8ef6ff" }}>
          AHMAD ALAYDI · .NET ARCHITECT
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700 }}>Ahmad Alaydi</div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 32, color: "#c5d7e4" }}>
            Senior Software Architect & Distributed Systems Engineer
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9ef4ff" }}>
          99.99% uptime · sub-45ms · 100M+ requests/day
        </div>
      </div>
    ),
    { ...size },
  );
}
