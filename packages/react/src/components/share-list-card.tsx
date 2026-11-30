"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, GlobeIcon } from "../lib/icons";

export interface ShareListCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  listName?: string;
  itemCount?: number;
  privacy?: "link" | "private";
  link?: string;
  onPrivacyChange?: (privacy: "link" | "private") => void;
  onCopyLink?: () => void;
}

const ShareListCard = React.forwardRef<HTMLDivElement, ShareListCardProps>(
  (
    {
      className,
      listName = "Monsoon wishlist",
      itemCount = 12,
      privacy = "link",
      link = "goatui.app/lists/monsoon",
      onPrivacyChange,
      onCopyLink,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false);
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
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg text-foreground">{listName}</h3>
            <p className="text-[11px] tabular-nums text-muted-foreground">{itemCount} saved items</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
            <GlobeIcon className="h-3 w-3" aria-hidden />
            {privacy === "link" ? "Anyone with the link" : "Only you"}
          </span>
        </div>
        <div role="radiogroup" aria-label="List privacy" className="mt-3 flex gap-1.5">
          {(["link", "private"] as const).map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={privacy === p}
              onClick={() => onPrivacyChange?.(p)}
              className={cn(
                "flex-1 rounded-md border px-2 py-1.5 text-xs transition-colors",
                privacy === p
                  ? "border-primary bg-primary/5 font-medium text-primary"
                  : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              {p === "link" ? "Link sharing on" : "Keep private"}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-dashed border-border p-2">
          <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground">{link}</span>
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              onCopyLink?.();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3 w-3" aria-hidden />
                Copied
              </>
            ) : (
              "Copy link"
            )}
          </button>
        </div>
      </div>
    );
  }
);
ShareListCard.displayName = "ShareListCard";

export { ShareListCard };
