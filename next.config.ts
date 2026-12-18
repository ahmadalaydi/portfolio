import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fully static site: `next build` writes plain HTML/CSS/JS to ./out (served by Netlify).
  output: "export",
  // Each page becomes folder/index.html, which every static host serves cleanly.
  trailingSlash: true,
  images: { unoptimized: true },
  // `npm run dev` only: let phones on the same Wi-Fi load the dev scripts
  // (otherwise the page shows but nothing is interactive, e.g. the theme slider).
  allowedDevOrigins: ["10.*.*.*", "192.168.*.*", "172.*.*.*", "*.local"],
};

export default nextConfig;
