"use client";

import * as React from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./sheet";

export interface ShareTarget {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface ShareSheetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Link that "Copy link" copies. */
  url: string;
  title?: string;
  description?: string;
  targets?: readonly ShareTarget[];
  onShare?: (targetId: string) => void;
  /** Called after the link was copied. */
  onCopied?: () => void;
  copyLabel?: string;
  copiedLabel?: string;
}

/** Bottom sheet with share targets and a copy-link row. Copy uses the clipboard API and shows a confirmation. */
function ShareSheet({ open, onOpenChange, url, title = "Share", description = "Choose where to send this.", targets = [], onShare, onCopied, copyLabel = "Copy link", copiedLabel = "Copied" }: ShareSheetProps) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onCopied?.();
    } catch {
      setCopied(false);
    }
  };
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="mx-auto max-w-md">
        <SheetTitle>{title}</SheetTitle>
        <SheetDescription>{description}</SheetDescription>
        {targets.length > 0 && (
          <ul className="grid grid-cols-4 gap-2">
            {targets.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => onShare?.(t.id)}
                  className="flex min-h-16 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t.icon && <span aria-hidden className="text-xl">{t.icon}</span>}
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-2 rounded-xl border border-border p-2 pl-3">
          <input readOnly value={url} aria-label="Link" onFocus={(e) => e.currentTarget.select()} className="min-w-0 flex-1 bg-transparent text-xs text-muted-foreground outline-none" />
          <button
            type="button"
            onClick={copy}
            className="min-h-9 cursor-pointer rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>
        <span role="status" className="sr-only">{copied ? copiedLabel : ""}</span>
      </SheetContent>
    </Sheet>
  );
}

export { ShareSheet };
