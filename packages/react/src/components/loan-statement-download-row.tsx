"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon, CheckIcon } from "../lib/icons";

export interface LoanDocument {
  id: string;
  label: string;
  periodLabel: string;
}

/** Download statements and interest certificates for tax season. */
export interface LoanStatementDownloadRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDownload"> {
  documents?: LoanDocument[];
  onDownload?: (id: string) => void;
}

export const LoanStatementDownloadRow = React.forwardRef<HTMLDivElement, LoanStatementDownloadRowProps>(
  function LoanStatementDownloadRow(
    {
      className,
      documents = [
        { id: "interest-cert", label: "Interest certificate", periodLabel: "FY 2025-26" },
        { id: "statement", label: "Loan statement", periodLabel: "Apr 2025 - Mar 2026" },
      ],
      onDownload,
      ...props
    },
    ref
  ) {
    const [done, setDone] = React.useState<string[]>([]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Statements and certificates</p>
        <ul className="mt-3 space-y-1.5">
          {documents.map((doc) => {
            const got = done.includes(doc.id);
            return (
              <li key={doc.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{doc.label}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">{doc.periodLabel}</p>
                </div>
                <button
                  type="button"
                  disabled={got}
                  onClick={() => {
                    setDone([...done, doc.id]);
                    onDownload?.(doc.id);
                  }}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition-colors",
                    got
                      ? "border-success/40 bg-success/10 text-success"
                      : "border-border bg-transparent text-muted-foreground hover:border-primary/50"
                  )}
                >
                  {got ? (
                    <>
                      <CheckIcon className="h-3 w-3" /> Saved
                    </>
                  ) : (
                    <>
                      <DownloadIcon className="h-3 w-3" /> PDF
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default LoanStatementDownloadRow;
