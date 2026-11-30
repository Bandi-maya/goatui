"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VisitorInfo {
  name: string;
  location: string;
  browser: string;
  currentPage: string;
  visits: number;
  lastSeen: string;
}

export interface VisitorInfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  visitor?: VisitorInfo;
  title?: string;
}

const DEFAULT_VISITOR: VisitorInfo = {
  name: "Ravi Kumar",
  location: "Hyderabad, IN",
  browser: "Safari 26 on iOS",
  currentPage: "/pricing",
  visits: 12,
  lastSeen: "just now",
};

const VisitorInfoCard = React.forwardRef<HTMLDivElement, VisitorInfoCardProps>(
  ({ className, visitor = DEFAULT_VISITOR, title = "Visitor", ...props }, ref) => {
    const rows: Array<[string, React.ReactNode]> = [
      ["Location", visitor.location],
      ["Using", visitor.browser],
      ["Viewing", <span key="p" className="font-mono">{visitor.currentPage}</span>],
      ["Visits", `${visitor.visits} total`],
      ["Last seen", visitor.lastSeen],
    ];
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-muted text-sm font-medium text-foreground">
            {visitor.name.slice(0, 1)}
          </span>
          <div>
            <h3 className="font-serif text-lg leading-tight text-foreground">{visitor.name}</h3>
            <p className="text-[11px] text-muted-foreground">{title}</p>
          </div>
        </div>
        <dl className="divide-y divide-dashed divide-border">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 py-2">
              <dt className="shrink-0 text-xs text-muted-foreground">{k}</dt>
              <dd className="truncate text-sm text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
);
VisitorInfoCard.displayName = "VisitorInfoCard";

export { VisitorInfoCard };
