"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OvInfo, OvSuccess, OvWarn, OvX } from "./overlays-shared";

export type BannerSeverity = "info" | "success" | "warning";

export interface BannerItem {
  id: string;
  title: string;
  description?: string;
  severity?: BannerSeverity;
}

export interface BannerStackProps {
  banners?: BannerItem[];
  /** How many banners show before collapsing behind an expander. */
  maxVisible?: number;
  onDismiss?: (id: string) => void;
  className?: string;
}

const DEFAULT_BANNERS: BannerItem[] = [
  { id: "b1", title: "Scheduled maintenance", description: "Sunday 02:00-03:00 IST.", severity: "info" },
  { id: "b2", title: "Usage near limit", description: "You have used 90% of this month's quota.", severity: "warning" },
  { id: "b3", title: "Backup complete", severity: "success" },
];

const ICONS: Record<BannerSeverity, React.ReactNode> = {
  info: <OvInfo width={14} height={14} />,
  success: <OvSuccess width={14} height={14} />,
  warning: <OvWarn width={14} height={14} />,
};

const BannerStack = React.forwardRef<HTMLDivElement, BannerStackProps>(
  ({ banners = DEFAULT_BANNERS, maxVisible = 2, onDismiss, className }, ref) => {
    const [dismissed, setDismissed] = React.useState<string[]>([]);
    const [expanded, setExpanded] = React.useState(false);

    const visible = banners.filter((b) => !dismissed.includes(b.id));
    const shown = expanded ? visible : visible.slice(0, maxVisible);
    const hiddenCount = visible.length - shown.length;

    const dismiss = (id: string) => {
      setDismissed((d) => [...d, id]);
      onDismiss?.(id);
    };

    return (
      <div ref={ref} className={cn("flex flex-col gap-1.5", className)} role="region" aria-label="Notifications">
        {shown.map((b) => (
          <div
            key={b.id}
            role="alert"
            data-severity={b.severity ?? "info"}
            className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2 text-card-foreground shadow-sm"
          >
            <span className="text-muted-foreground">{ICONS[b.severity ?? "info"]}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">{b.title}</p>
              {b.description ? <p className="text-[11px] text-muted-foreground">{b.description}</p> : null}
            </div>
            <button
              type="button"
              aria-label={`Dismiss ${b.title}`}
              onClick={() => dismiss(b.id)}
              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <OvX width={12} height={12} />
            </button>
          </div>
        ))}
        {hiddenCount > 0 ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="rounded-lg border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            Show {hiddenCount} more
          </button>
        ) : null}
        {visible.length === 0 ? (
          <p className="px-1 py-2 text-xs text-muted-foreground">All caught up.</p>
        ) : null}
      </div>
    );
  },
);
BannerStack.displayName = "BannerStack";
export { BannerStack };
