"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { contentEn, type Content } from "@/lib/content";
import { contentAr } from "@/lib/content.ar";
import { strings, type Strings } from "@/lib/strings";

export type Lang = "en" | "ar";

type LangContext = { lang: Lang; setLang: (lang: Lang) => void; c: Content; t: Strings };

const Ctx = createContext<LangContext | null>(null);

/** Sets <html lang/dir>. Also inlined by layout.tsx before first paint. */
export function applyLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The page is pre-rendered in English; the startup script has already set
  // <html lang> to the visitor's language, so switch to it right after load.
  const [lang, setLangState] = useState<Lang>("en");
  const pathname = usePathname();

  useEffect(() => {
    if (document.documentElement.lang === "ar") setLangState("ar");
  }, []);

  // Browser tab title follows the language (and the page).
  useEffect(() => {
    const t = strings[lang];
    const name = (lang === "ar" ? contentAr : contentEn).profile.name;
    const wanted = pathname.startsWith("/cv") ? `${t.tabCv} · ${name}` : `${name} — ${t.tabTitle}`;
    const apply = () => {
      if (document.title !== wanted) document.title = wanted;
    };
    apply();
    // Next.js renders its static (English) <title> (sometimes in <body>); put ours back when it does.
    const observer = new MutationObserver(apply);
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, pathname]);

  // Reveal the page once the rendered language matches <html lang>.
  useEffect(() => {
    if (document.documentElement.lang === lang) document.documentElement.classList.remove("lang-pending");
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    applyLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {}
  }, []);

  const value: LangContext = {
    lang,
    setLang,
    c: lang === "ar" ? contentAr : contentEn,
    t: strings[lang],
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
