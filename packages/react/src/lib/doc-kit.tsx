"use client";

import * as React from "react";
import { cn } from "./utils";

export function money(n: number, currency = "USD", locale = "en-US") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
}

/** Paper surface used by the document components. Uses card tokens on screen and prints black on white. */
export const paper = "bg-card text-card-foreground border border-border shadow-sm print:border-0 print:bg-white print:text-black print:shadow-none";

export function PrintButton({ onPrint, label = "Print", className }: { onPrint?: () => void; label?: string; className?: string }) {
  return (
    <button type="button" onClick={() => (onPrint ? onPrint() : typeof window !== "undefined" && window.print?.())} className={cn("inline-flex min-h-11 items-center rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground transition-transform hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:hidden", className)}>
      {label}
    </button>
  );
}
