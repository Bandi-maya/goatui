"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChainLink {
  label: string;
  state: string;
}

/** Where the buying chain stands, link by link. */
export interface ChainStatusRowProps extends React.HTMLAttributes<HTMLDivElement> {
  links?: ChainLink[];
  note?: string;
}

const DEFAULT_LINKS: ChainLink[] = [
  { label: "Your buyer", state: "Mortgage offered" },
  { label: "You", state: "Offer accepted" },
  { label: "Your seller", state: "Searches underway" },
  { label: "Top of chain", state: "No onward purchase" },
];

export const ChainStatusRow = React.forwardRef<HTMLDivElement, ChainStatusRowProps>(
  function ChainStatusRow(
    {
      className,
      links = DEFAULT_LINKS,
      note = "The agent updates this board every Friday.",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">The chain</p>
          <span className="text-xs tabular-nums text-muted-foreground">{links.length} links</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              aria-pressed={picked === link.label}
              onClick={() => setPicked(link.label)}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === link.label ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span>{link.label}</span>
              <span className={picked === link.label ? "text-primary-foreground/80" : "text-muted-foreground"}>
                {link.state}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${picked}: ${links.find((link) => link.label === picked)?.state}. ${note}`
            : `Tap a link for where it stands. ${note}`}
        </p>
      </div>
    );
  }
);

export default ChainStatusRow;
