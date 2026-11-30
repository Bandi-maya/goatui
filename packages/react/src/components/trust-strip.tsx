"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TrustIcon = "shield" | "truck" | "return" | "lock" | "star";
export interface TrustItem { id: string; label: string; detail?: string; icon: TrustIcon }
export interface TrustStripProps extends React.HTMLAttributes<HTMLUListElement> {
  items: readonly TrustItem[];
}

const PATH: Record<TrustIcon, React.ReactNode> = {
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4" />,
  truck: <path d="M3 7h11v9H3z M14 10h4l3 3v3h-7z M7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z M17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />,
  return: <path d="M9 7H4v5 M4 12a8 8 0 1115 3" />,
  lock: <path d="M6 11h12v9H6z M8 11V8a4 4 0 018 0v3" />,
  star: <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z" />,
};

/** A strip of trust points such as secure payment and free returns. Each has a line icon, a label and a short detail, and the strip folds to two columns on narrow screens. */
const TrustStrip = React.forwardRef<HTMLUListElement, TrustStripProps>(({ items, className, ...props }, ref) => (
  <ul ref={ref} className={cn("grid w-full grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4", className)} {...props}>
    {items.map((t) => (
      <li key={t.id} className="flex items-start gap-2 bg-card p-3">
        <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">{PATH[t.icon]}</svg>
        <span><span className="block text-sm font-medium leading-tight text-foreground">{t.label}</span>{t.detail && <span className="block text-xs text-muted-foreground">{t.detail}</span>}</span>
      </li>
    ))}
  </ul>
));
TrustStrip.displayName = "TrustStrip";

export { TrustStrip };
