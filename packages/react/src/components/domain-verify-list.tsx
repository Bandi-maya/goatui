"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, GlobeIcon } from "../lib/icons";

export type DomainStatus = "verified" | "pending" | "failed";

export interface DomainEntry {
  id: string;
  name: string;
  status: DomainStatus;
  record?: string;
}

export interface DomainVerifyListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  domains?: DomainEntry[];
  title?: string;
  onChange?: (domains: DomainEntry[]) => void;
}

const DEFAULT_DOMAINS: DomainEntry[] = [
  { id: "d1", name: "northwind.co", status: "verified" },
  { id: "d2", name: "app.northwind.co", status: "pending", record: "TXT goat-verify=nx4821" },
  { id: "d3", name: "mail.northwind.co", status: "failed", record: "TXT goat-verify=mx7739" },
];

const LABEL: Record<DomainStatus, string> = {
  verified: "Verified",
  pending: "Pending",
  failed: "Check failed",
};

const DomainVerifyList = React.forwardRef<HTMLDivElement, DomainVerifyListProps>(
  ({ className, domains: domainsProp, title = "Domains", onChange, ...props }, ref) => {
    const [inner, setInner] = React.useState<DomainEntry[]>(DEFAULT_DOMAINS);
    const domains = domainsProp ?? inner;

    const verify = (id: string) => {
      const next = domains.map((d) => (d.id === id ? { ...d, status: "verified" as DomainStatus } : d));
      if (domainsProp === undefined) setInner(next);
      onChange?.(next);
    };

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
        <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
        <ul className="divide-y divide-dashed divide-border">
          {domains.map((d) => (
            <li key={d.id} className="flex min-h-11 items-center gap-2 py-2">
              <GlobeIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{d.name}</p>
                {d.status !== "verified" && d.record && (
                  <p className="truncate font-mono text-[11px] text-muted-foreground">{d.record}</p>
                )}
              </div>
              {d.status === "verified" ? (
                <span className="flex items-center gap-1 text-xs text-success">
                  <CheckIcon className="h-3.5 w-3.5" />
                  {LABEL[d.status]}
                </span>
              ) : (
                <>
                  <span className={cn("text-xs", d.status === "failed" ? "text-destructive" : "text-warning")}>
                    {LABEL[d.status]}
                  </span>
                  <button
                    type="button"
                    onClick={() => verify(d.id)}
                    className="min-h-11 rounded px-2 text-xs text-foreground transition-colors duration-150 hover:bg-muted"
                  >
                    Verify
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
DomainVerifyList.displayName = "DomainVerifyList";

export { DomainVerifyList };
