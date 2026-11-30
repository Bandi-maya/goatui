"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothPairingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tablets with whether each is linked to the booth. */
  tablets: PhotoboothTablet[];
}

export interface PhotoboothTablet {
  id: string;
  /** Tablet as written. */
  label: string;
  /** True when the tablet is linked. */
  linked: boolean;
}

/** A tablets pairing row. A tablet shape for each one, solid with the word linked or an outline with the word waiting, and a line in words (Pairing 2 of 3 linked). States are props from the desk, nothing is advised. */
const PhotoboothPairingRow = React.forwardRef<HTMLDivElement, PhotoboothPairingRowProps>(({ tablets, className, ...props }, ref) => {
  const n = tablets.filter((t) => t.linked).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{tablets.map((t) => (<li key={t.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><svg viewBox="0 0 28 22" className="h-7 w-9" fill={t.linked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="2" y="2" width="24" height="18" rx="3" /></svg><span>{t.label}</span><span className="font-semibold">{t.linked ? "linked" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{tablets.length === 0 ? "Pairing none listed" : `Pairing ${n} of ${tablets.length} linked`}</p>
    </div>
  );
});
PhotoboothPairingRow.displayName = "PhotoboothPairingRow";

export { PhotoboothPairingRow };
