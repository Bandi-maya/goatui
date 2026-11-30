"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, FileIcon } from "../lib/icons";

/** Free wifi: the network and how to get on it. */
export interface WifiAccessNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  network?: string;
  howTo?: string;
}

export const WifiAccessNoteRow = React.forwardRef<HTMLDivElement, WifiAccessNoteRowProps>(
  function WifiAccessNoteRow(
    {
      className,
      network = "RiversideLibrary-Free",
      howTo = "Pick the network, tap Accept on the welcome page, and you are online for four hours at a time.",
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Free wifi</p>
        <div className="mt-2 flex items-center justify-between gap-2 rounded-md bg-muted px-3 py-2">
          <code className="text-xs font-medium text-foreground">{network}</code>
          <button
            type="button"
            onClick={() => setCopied(true)}
            className="inline-flex items-center gap-1 rounded-md bg-card px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5 text-success" aria-hidden /> : <FileIcon className="h-3.5 w-3.5" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {copied ? "Network name copied. No password needed." : howTo}
        </p>
      </div>
    );
  }
);

export default WifiAccessNoteRow;
