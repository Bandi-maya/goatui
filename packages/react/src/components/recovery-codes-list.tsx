"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuCheck, AuCopy, AuDownload } from "./auth-extras-shared";

export interface RecoveryCodesListProps {
  codes?: string[];
  /** Called with the full text when copy succeeds or is requested. */
  onCopy?: (text: string) => void;
  /** Called to perform the download yourself; default downloads a text file in the browser. */
  onDownload?: (text: string) => void;
  className?: string;
}

const DEFAULT_CODES = ["kfm2-9xqp", "vr7n-4tad", "pwe8-1zmc", "qj5h-6yuv", "bx3k-8sfn", "mt9d-2wlg"];

const RecoveryCodesList = React.forwardRef<HTMLDivElement, RecoveryCodesListProps>(
  ({ codes = DEFAULT_CODES, onCopy, onDownload, className }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const text = codes.join("\n");

    const copy = async () => {
      onCopy?.(text);
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          await navigator.clipboard.writeText(text);
        }
        setCopied(true);
        if (typeof window !== "undefined") window.setTimeout(() => setCopied(false), 2000);
      } catch {
        /* clipboard unavailable; onCopy still received the text */
      }
    };

    const download = () => {
      if (onDownload) {
        onDownload(text);
        return;
      }
      if (typeof document === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) return;
      const blob = new Blob([text], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "recovery-codes.txt";
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-5", className)}>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">Recovery codes</h3>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={copy}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent"
            >
              {copied ? <AuCheck width={12} height={12} /> : <AuCopy width={12} height={12} />}
              {copied ? "Copied" : "Copy all"}
            </button>
            <button
              type="button"
              onClick={download}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent"
            >
              <AuDownload width={12} height={12} /> Download
            </button>
          </div>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Each code works once. Store them somewhere safe.</p>
        <ul className="mt-3 grid grid-cols-2 gap-1.5">
          {codes.map((c) => (
            <li key={c} className="rounded-md bg-muted/60 px-3 py-1.5 text-center font-mono text-xs text-foreground">
              {c}
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
RecoveryCodesList.displayName = "RecoveryCodesList";
export { RecoveryCodesList };
