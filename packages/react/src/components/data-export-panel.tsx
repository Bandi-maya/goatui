"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon, PlusIcon } from "../lib/icons";

export interface ExportJob {
  id: string;
  label: string;
  created: string;
  size: string;
  status: "ready" | "processing";
}

export interface DataExportPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  jobs?: ExportJob[];
  title?: string;
  subtitle?: string;
  onRequest?: () => void;
  onDownload?: (id: ExportJob["id"]) => void;
  onChange?: (jobs: ExportJob[]) => void;
}

const DEFAULT_JOBS: ExportJob[] = [
  { id: "ex1", label: "Full workspace export", created: "28 Nov", size: "12.4 MB", status: "ready" },
  { id: "ex2", label: "Projects only", created: "21 Nov", size: "3.1 MB", status: "ready" },
];

const DataExportPanel = React.forwardRef<HTMLDivElement, DataExportPanelProps>(
  (
    {
      className,
      jobs: jobsProp,
      title = "Data export",
      subtitle = "Downloads",
      onRequest,
      onDownload,
      onChange,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<ExportJob[]>(DEFAULT_JOBS);
    const jobs = jobsProp ?? inner;

    const request = () => {
      const next: ExportJob[] = [
        { id: `ex-${Date.now()}`, label: "Full workspace export", created: "just now", size: "12.4 MB", status: "ready" },
        ...jobs,
      ];
      if (jobsProp === undefined) setInner(next);
      onChange?.(next);
      onRequest?.();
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
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={request}
            className="flex min-h-11 items-center gap-1 rounded-md bg-primary px-3 text-sm text-primary-foreground transition-opacity duration-150 hover:opacity-90"
          >
            <PlusIcon className="h-4 w-4" />
            Request export
          </button>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {jobs.map((j) => (
            <li key={j.id} className="flex min-h-11 items-center gap-2 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{j.label}</p>
                <p className="text-[11px] tabular-nums text-muted-foreground">
                  {j.created} · {j.size}
                </p>
              </div>
              {j.status === "processing" ? (
                <span className="text-xs text-warning">Processing</span>
              ) : (
                <button
                  type="button"
                  onClick={() => onDownload?.(j.id)}
                  className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                >
                  <DownloadIcon className="h-3.5 w-3.5" />
                  Download
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
DataExportPanel.displayName = "DataExportPanel";

export { DataExportPanel };
