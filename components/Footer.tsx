"use client";

import { useLang } from "./LanguageProvider";

export function Footer() {
  const { c, t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <p>© {new Date().getFullYear()} {c.profile.name}</p>
        <p>{t.footerTagline}</p>
      </div>
    </footer>
  );
}
