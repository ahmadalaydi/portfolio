"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { IconClose, IconMenu, LogoMark } from "./icons";
import { useLang } from "./LanguageProvider";
import { ThemeSlider } from "./ThemeSlider";

/** Section ids on the home page that have a matching nav entry (same in every language). */
const homeSections = nav
  .map((item) => item.href.split("#")[1])
  .filter((id): id is string => Boolean(id));

function LanguageToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      lang={lang === "ar" ? "en" : "ar"}
    >
      {t.languageButton}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const { c, t } = useLang();
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Nav is clear at the top of the page and turns into frosted glass once you scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav entry of the section currently in view.
  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      // Look sections up fresh each time: navigation can re-render the page,
      // which would leave references from the first load pointing at removed nodes.
      const els = homeSections
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null && el.isConnected);
      if (!els.length) return;
      const line = window.innerHeight * 0.35;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      // At the very bottom, the last section wins even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = els[els.length - 1].id;
      }
      setActive(current);
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [pathname]);

  function isCurrent(href: string) {
    const [path, hash] = href.split("#");
    if (hash) return pathname === "/" && active === hash;
    return pathname === path || pathname.startsWith(`${path}/`);
  }

  const links = c.nav.map((item) => {
    const hash = item.href.split("#")[1];
    const props = {
      "aria-current": isCurrent(item.href) ? ("page" as const) : undefined,
      onClick: () => {
        setOpen(false);
        if (hash) setActive(hash);
      },
    };
    // On the home page, section links are plain anchors: the browser just scrolls,
    // with no client-side navigation re-rendering the page.
    return pathname === "/" && hash ? (
      <a key={item.href} href={`#${hash}`} {...props}>
        {item.label}
      </a>
    ) : (
      <Link key={item.href} href={item.href} {...props}>
        {item.label}
      </Link>
    );
  });

  return (
    <>
      <a className="skip-link" href="#content">
        {t.skipToContent}
      </a>
      <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
        <div className="container header-bar">
          <Link className="logo" href="/#top" aria-label={`${c.profile.name} — ${t.home}`}>
            <LogoMark className="logo-mark" />
            <span className="logo-text">
              <span className="logo-name">{c.profile.name}</span>
              <span className="logo-role">{c.profile.shortRole}</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label={t.mainNav}>
            {links}
          </nav>
          <div className="header-cta">
            <LanguageToggle />
            <ThemeSlider />
          </div>
          <div className="header-mobile-actions">
            <LanguageToggle />
            <ThemeSlider />
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
        <div id="mobile-nav" className={`mobile-nav${open ? " is-open" : ""}`} hidden={!open}>
          <nav aria-label={t.mobileNav}>{links}</nav>
        </div>
      </header>
    </>
  );
}
