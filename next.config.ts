import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fully static site: `next build` writes plain HTML/CSS/JS to ./out (served by Netlify).
  output: "export",
  // Each page becomes folder/index.html, which every static host serves cleanly.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
