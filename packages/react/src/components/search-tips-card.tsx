"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SearchTip {
  id: string;
  syntax: string;
  meaning: string;
  example: string;
}

export interface SearchTipsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tips?: SearchTip[];
  title?: string;
  onTryExample?: (example: string) => void;
}

const DEFAULT_TIPS: SearchTip[] = [
  { id: "tip-from", syntax: "from:", meaning: "sent by a person", example: "from:asha" },
  { id: "tip-before", syntax: "before:", meaning: "older than a date", example: "before:friday" },
  { id: "tip-has", syntax: "has:", meaning: "with an attachment or link", example: "has:attachment" },
  { id: "tip-exact", syntax: "\"quotes\"", meaning: "exact phrase", example: "\"launch plan\"" },
];

const SearchTipsCard = React.forwardRef<HTMLDivElement, SearchTipsCardProps>(
  ({ className, tips = DEFAULT_TIPS, title = "Search smarter", onTryExample, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="font-serif text-lg text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {tips.map((t) => (
          <li key={t.id} className="flex items-center gap-3">
            <code className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
              {t.syntax}
            </code>
            <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{t.meaning}</span>
            <button
              type="button"
              onClick={() => onTryExample?.(t.example)}
              className="shrink-0 rounded-md border border-border px-2 py-1 font-mono text-[11px] text-foreground transition-colors hover:bg-muted"
            >
              {t.example}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
);
SearchTipsCard.displayName = "SearchTipsCard";

export { SearchTipsCard };
