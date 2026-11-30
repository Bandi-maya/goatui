"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon } from "../lib/icons";

export interface BioLink {
  id: string;
  label: string;
  url: string;
  tapsLabel?: string;
  pinned?: boolean;
}

export interface BioLinkCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  ownerLabel?: string;
  links?: BioLink[];
  onSelect?: (id: BioLink["id"]) => void;
}

const DEFAULT_LINKS: BioLink[] = [
  { id: "bl-1", label: "Portfolio - selected work", url: "bandi.design", tapsLabel: "1.2k taps", pinned: true },
  { id: "bl-2", label: "Goat UI on GitHub", url: "github.com/bandi-maya", tapsLabel: "843 taps" },
  { id: "bl-3", label: "Newsletter - Build notes", url: "bandi.substack.com", tapsLabel: "312 taps" },
];

const BioLinkCard = React.forwardRef<HTMLDivElement, BioLinkCardProps>(
  (
    { className, ownerLabel = "@bandimaya", links = DEFAULT_LINKS, onSelect, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="font-serif text-lg text-foreground">{ownerLabel}</h3>
      <ul className="mt-2 space-y-1.5">
        {links.map((l) => (
          <li key={l.id}>
            <button
              type="button"
              onClick={() => onSelect?.(l.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md border p-2.5 text-left transition-colors",
                l.pinned ? "border-primary/40 bg-primary/5" : "border-border hover:bg-muted"
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-foreground">
                  {l.label}
                  {l.pinned ? (
                    <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      Pinned
                    </span>
                  ) : null}
                </span>
                <span className="block truncate text-[11px] text-muted-foreground">
                  {l.url}
                  {l.tapsLabel ? <span className="tabular-nums"> - {l.tapsLabel}</span> : null}
                </span>
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
);
BioLinkCard.displayName = "BioLinkCard";

export { BioLinkCard };
