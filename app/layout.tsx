import type { Metadata } from "next";
import { Cairo, Manrope, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { applyThemeMix } from "@/lib/theme";
import { profile } from "@/lib/content";
import "./globals.css";

// Runs before first paint: restore the saved slider value (or the device preference).
const themeScript = `try{var m=parseFloat(localStorage.getItem("themeMix"));if(!(m>=0&&m<=1)){var o=localStorage.getItem("theme");m=o==="light"?1:o==="dark"?0:matchMedia("(prefers-color-scheme: light)").matches?1:0}m=Math.round(m);(${applyThemeMix.toString()})(m)}catch(e){}`;

// Runs before first paint: pick the language (saved choice, else the browser language)
// and set <html lang/dir>. Arabic visitors briefly hide the English pre-render
// (lang-pending) until React swaps the text in, so English never flashes.
const langScript = `try{var l=localStorage.getItem("lang");if(l!=="ar"&&l!=="en"){l=(navigator.language||"").toLowerCase().indexOf("ar")===0?"ar":"en"}var h=document.documentElement;h.lang=l;h.dir=l==="ar"?"rtl":"ltr";if(l==="ar")h.classList.add("lang-pending")}catch(e){}`;

const outfit = Outfit({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-arabic", display: "swap" });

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
    <html lang="en" className={`${outfit.variable} ${manrope.variable} ${cairo.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript + langScript,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <div className="site-shell">
            <Header />
            <div id="content">{children}</div>
            <Footer />
          </div>
          <ScrollReveal />
        </LanguageProvider>
      </body>
    </html>
  );
}
