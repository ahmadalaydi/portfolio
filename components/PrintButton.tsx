"use client";

import { IconDownload } from "./icons";

export function PrintButton() {
  return (
    <button className="btn btn-primary no-print" type="button" onClick={() => window.print()}>
      <IconDownload /> Save as PDF
    </button>
  );
}
