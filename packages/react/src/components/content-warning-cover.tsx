"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeIcon, EyeOffIcon } from "../lib/icons";

export interface ContentWarningCoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReveal"> {
  reasonLabel?: string;
  authorLabel?: string;
  previewLabel?: string;
  onReveal?: (revealed: boolean) => void;
}

const ContentWarningCover = React.forwardRef<HTMLDivElement, ContentWarningCoverProps>(
  (
    {
      className,
      reasonLabel = "Sensitive content",
      authorLabel = "Posted by @streetphoto.hyd",
      previewLabel = "A street photograph with flashing lights.",
      onReveal,
      ...props
    },
    ref
  ) => {
    const [revealed, setRevealed] = React.useState(false);
    const toggle = () => {
      const next = !revealed;
      setRevealed(next);
      onReveal?.(next);
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full overflow-hidden rounded-md border border-border bg-card",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {revealed ? (
          <div className="p-3 sm:p-5">
            <div className="flex h-28 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">
              {previewLabel}
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="text-[11px] text-muted-foreground">{authorLabel}</span>
              <button
                type="button"
                onClick={toggle}
                className="flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-foreground transition-colors hover:bg-muted"
              >
                <EyeOffIcon className="h-3 w-3" aria-hidden />
                Hide
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={toggle}
            className="flex w-full flex-col items-center gap-1.5 bg-muted/60 p-6 text-center transition-colors hover:bg-muted"
          >
            <EyeIcon className="h-5 w-5 text-muted-foreground" aria-hidden />
            <span className="text-sm font-medium text-foreground">{reasonLabel}</span>
            <span className="text-[11px] text-muted-foreground">
              {authorLabel}. Tap to view.
            </span>
          </button>
        )}
      </div>
    );
  }
);
ContentWarningCover.displayName = "ContentWarningCover";

export { ContentWarningCover };
