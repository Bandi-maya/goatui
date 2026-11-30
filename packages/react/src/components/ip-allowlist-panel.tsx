"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon, XIcon } from "../lib/icons";

export interface AllowlistEntry {
  id: string;
  cidr: string;
  note?: string;
}

export interface IpAllowlistPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  entries?: AllowlistEntry[];
  title?: string;
  subtitle?: string;
  onChange?: (entries: AllowlistEntry[]) => void;
}

const DEFAULT_ENTRIES: AllowlistEntry[] = [
  { id: "ip1", cidr: "103.21.44.0/24", note: "Hyderabad office" },
  { id: "ip2", cidr: "49.207.0.0/16", note: "VPN egress" },
];

const CIDR = /^\d{1,3}(\.\d{1,3}){3}\/\d{1,2}$/;

const IpAllowlistPanel = React.forwardRef<HTMLDivElement, IpAllowlistPanelProps>(
  (
    { className, entries: entriesProp, title = "IP allowlist", subtitle = "API access", onChange, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState<AllowlistEntry[]>(DEFAULT_ENTRIES);
    const [draft, setDraft] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);
    const entries = entriesProp ?? inner;

    const commit = (next: AllowlistEntry[]) => {
      if (entriesProp === undefined) setInner(next);
      onChange?.(next);
    };

    const add = () => {
      const cidr = draft.trim();
      if (!CIDR.test(cidr)) {
        setError("Enter a valid CIDR range, like 103.21.44.0/24");
        return;
      }
      setError(null);
      setDraft("");
      commit([...entries, { id: `ip-${Date.now()}`, cidr }]);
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
        <div className="mb-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {entries.map((e) => (
            <li key={e.id} className="flex min-h-11 items-center gap-2 py-1.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-mono text-sm text-foreground">{e.cidr}</span>
                {e.note && <span className="block truncate text-[11px] text-muted-foreground">{e.note}</span>}
              </span>
              <button
                type="button"
                aria-label={`Remove ${e.cidr}`}
                onClick={() => commit(entries.filter((x) => x.id !== e.id))}
                className="grid h-11 w-11 place-items-center rounded text-muted-foreground transition-colors duration-150 hover:bg-destructive/10 hover:text-destructive"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex gap-2">
          <input
            value={draft}
            onChange={(ev) => setDraft(ev.target.value)}
            onKeyDown={(ev) => ev.key === "Enter" && add()}
            placeholder="0.0.0.0/0"
            aria-label="CIDR range"
            className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-background px-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="button"
            onClick={add}
            className="flex min-h-11 items-center gap-1 rounded-md bg-primary px-3 text-sm text-primary-foreground transition-opacity duration-150 hover:opacity-90"
          >
            <PlusIcon className="h-4 w-4" />
            Add
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-1.5 text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);
IpAllowlistPanel.displayName = "IpAllowlistPanel";

export { IpAllowlistPanel };
