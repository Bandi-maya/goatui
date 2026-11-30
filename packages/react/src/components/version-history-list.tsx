"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon, RefreshIcon } from "../lib/icons";

export interface DocVersion {
  id: string;
  label: string;
  author: string;
  time: string;
  note?: string;
  isCurrent?: boolean;
}

export interface VersionHistoryListProps extends React.HTMLAttributes<HTMLDivElement> {
  versions?: DocVersion[];
  title?: string;
  onRestore?: (id: DocVersion["id"]) => void;
  onPreview?: (id: DocVersion["id"]) => void;
}

const DEFAULT_VERSIONS: DocVersion[] = [
  { id: "v-9", label: "v9", author: "Asha Rao", time: "10m ago", note: "Final pricing table", isCurrent: true },
  { id: "v-8", label: "v8", author: "Bandi Maya", time: "1h ago", note: "Rewrote the intro" },
  { id: "v-7", label: "v7", author: "Dev Patel", time: "3h ago" },
  { id: "v-6", label: "v6", author: "Asha Rao", time: "Yesterday", note: "Added competitor slide" },
];

const VersionHistoryList = React.forwardRef<HTMLDivElement, VersionHistoryListProps>(
  ({ className, versions = DEFAULT_VERSIONS, title = "Version history", onRestore, onPreview, ...props }, ref) => (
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
      <ul className="mt-3">
        {versions.map((v, i) => (
          <li
            key={v.id}
            className={cn("flex items-center gap-3 py-2.5", i > 0 && "border-t border-dashed border-border")}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ClockIcon className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-foreground">
                <span className="font-mono text-xs">{v.label}</span> · {v.author}
                {v.isCurrent ? (
                  <span className="ml-1.5 rounded-full bg-success/10 px-1.5 py-0.5 text-[10px] font-medium text-success">
                    Current
                  </span>
                ) : null}
              </span>
              <span className="block text-[11px] text-muted-foreground">
                {v.time}
                {v.note ? ` - ${v.note}` : ""}
              </span>
            </span>
            {v.isCurrent ? null : (
              <span className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onPreview?.(v.id)}
                  className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => onRestore?.(v.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <RefreshIcon className="h-3 w-3" aria-hidden />
                  Restore
                </button>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
);
VersionHistoryList.displayName = "VersionHistoryList";

export { VersionHistoryList };
