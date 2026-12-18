import type { Metadata } from "next";
import { Manrope, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollReveal } from "@/components/ScrollReveal";
import { profile } from "@/lib/content";
import "./globals.css";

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
            __html: `try{var m=parseFloat(localStorage.getItem("themeMix"));if(!(m>=0&&m<=1)){var o=localStorage.getItem("theme");m=o==="light"?1:o==="dark"?0:matchMedia("(prefers-color-scheme: light)").matches?1:0}var r=document.documentElement;var l=m>=0.5;r.style.setProperty("--t",String(m));r.style.setProperty("--tb",String(l?0.75+(m-0.5)*0.5:m*0.7));r.style.setProperty("--ti",l?"1":"0");r.dataset.theme=m>=0.5?"light":"dark"}catch(e){}`,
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
