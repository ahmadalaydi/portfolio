import type { Metadata } from "next";
import { Manrope, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollReveal } from "@/components/ScrollReveal";
import { applyThemeMix } from "@/lib/theme";
import { profile } from "@/lib/content";
import "./globals.css";

// Runs before first paint: restore the saved slider value (or the device preference).
const themeScript = `try{var m=parseFloat(localStorage.getItem("themeMix"));if(!(m>=0&&m<=1)){var o=localStorage.getItem("theme");m=o==="light"?1:o==="dark"?0:matchMedia("(prefers-color-scheme: light)").matches?1:0}(${applyThemeMix.toString()})(m)}catch(e){}`;

const outfit = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

// Netlify sets URL to the site's main address at build time.
const siteUrl = process.env.URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Software Architect`,
    template: `%s · ${profile.name}`,
  },
  description: profile.summary,
  openGraph: {
    title: `${profile.name} — Software Architect`,
    description: profile.summary,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <div className="site-shell">
          <Header />
          <div id="content">{children}</div>
          <Footer />
        </div>
        <ScrollReveal />
      </body>
    </html>
  );
}
