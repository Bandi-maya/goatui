"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

export interface CommunityRule {
  id: string;
  title: string;
  detail: string;
}

export interface CommunityRulesCardProps extends React.HTMLAttributes<HTMLDivElement> {
  communityLabel?: string;
  rules?: CommunityRule[];
  defaultOpen?: string;
}

const DEFAULT_RULES: CommunityRule[] = [
  { id: "ru-1", title: "Be kind in the comments", detail: "Critique the work, never the person. No slurs, pile-ons or baiting." },
  { id: "ru-2", title: "No self-promotion threads", detail: "Share your work only in the weekly showcase thread." },
  { id: "ru-3", title: "Mark spoilers for 48 hours", detail: "New episodes, match results and endings stay behind a warning for two days." },
];

const CommunityRulesCard = React.forwardRef<HTMLDivElement, CommunityRulesCardProps>(
  (
    { className, communityLabel = "r/hyderabadtech", rules = DEFAULT_RULES, defaultOpen, ...props },
    ref
  ) => {
    const [open, setOpen] = React.useState<string | null>(defaultOpen ?? rules[0]?.id ?? null);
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
        <h3 className="font-serif text-lg text-foreground">Community rules</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{communityLabel}</p>
        <div className="mt-2 divide-y divide-dashed divide-border">
          {rules.map((r, i) => {
            const isOpen = open === r.id;
            return (
              <div key={r.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : r.id)}
                  className="flex w-full items-center gap-2 py-2 text-left transition-colors hover:bg-muted/60"
                >
                  <span className="w-4 shrink-0 text-center text-[11px] tabular-nums text-muted-foreground">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-medium text-foreground">{r.title}</span>
                  <ChevronDownIcon
                    className={cn("h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                    aria-hidden
                  />
                </button>
                {isOpen ? (
                  <p className="pb-2 pl-6 pr-2 text-xs text-muted-foreground">{r.detail}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);
CommunityRulesCard.displayName = "CommunityRulesCard";

export { CommunityRulesCard };
