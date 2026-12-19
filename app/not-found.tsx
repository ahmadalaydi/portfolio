"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLang();
  return (
    <main className="section">
      <div className="container section-head left">
        <p className="eyebrow">404</p>
        <h1>{t.notFoundTitle}</h1>
        <p className="lede">{t.notFoundLede}</p>
        <Link className="btn btn-primary" href="/">
          {t.backHome}
        </Link>
      </div>
    </main>
  );
}
