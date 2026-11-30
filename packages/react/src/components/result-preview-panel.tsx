"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DsX } from "./discovery-shared";

export interface PreviewSection {
  heading: string;
  body: string;
}

export interface ResultPreviewPanelProps {
  open?: boolean;
  onClose?: () => void;
  title?: string;
  category?: string;
  meta?: { label: string; value: string }[];
  sections?: PreviewSection[];
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

const DEFAULT_SECTIONS: PreviewSection[] = [
  { heading: "Summary", body: "A quick look at the selected result without leaving the search context." },
  { heading: "Details", body: "Metadata, usage notes and related links render here." },
];

const ResultPreviewPanel = React.forwardRef<HTMLDivElement, ResultPreviewPanelProps>(
  (
    {
      open = true,
      onClose,
      title = "Data table with filters",
      category = "Components",
      meta = [
        { label: "Updated", value: "2 days ago" },
        { label: "Installs", value: "1.2k" },
      ],
      sections = DEFAULT_SECTIONS,
      actionLabel = "Open",
      onAction,
      className,
    },
    ref,
  ) => {
    if (!open) return null;
    return (
      <aside
        ref={ref}
        role="complementary"
        aria-label={`Preview: ${title}`}
        className={cn("flex w-80 flex-col rounded-xl border border-border bg-card", className)}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{category}</p>
          {onClose ? (
            <button
              type="button"
              aria-label="Close preview"
              onClick={onClose}
              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <DsX width={13} height={13} />
            </button>
          ) : null}
        </div>
        <div className="min-w-0 flex-1 px-4 py-3">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {meta.map((m) => (
              <div key={m.label} className="flex gap-1 text-[11px]">
                <dt className="text-muted-foreground">{m.label}:</dt>
                <dd className="text-foreground">{m.value}</dd>
              </div>
            ))}
          </dl>
          {sections.map((s) => (
            <div key={s.heading} className="mt-3">
              <p className="text-xs font-semibold text-foreground">{s.heading}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
        {onAction ? (
          <div className="border-t border-border px-4 py-2.5">
            <button
              type="button"
              onClick={onAction}
              className="w-full rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              {actionLabel}
            </button>
          </div>
        ) : null}
      </aside>
    );
  },
);
ResultPreviewPanel.displayName = "ResultPreviewPanel";
export { ResultPreviewPanel };
