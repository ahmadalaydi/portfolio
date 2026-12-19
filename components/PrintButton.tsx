"use client";

import { IconDownload } from "./icons";
import { useLang } from "./LanguageProvider";

export function PrintButton() {
  const { t } = useLang();
  return (
    <button className="btn btn-primary no-print" type="button" onClick={() => window.print()}>
      <IconDownload /> {t.savePdf}
    </button>
  );
}
