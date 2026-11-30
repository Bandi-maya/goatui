"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FlagIcon } from "../lib/icons";

/** Season captain and vice-captain announcement. */
export interface CaptainAnnouncementRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCongratulate"> {
  team?: string;
  captain?: string;
  viceCaptain?: string;
  season?: string;
  onCongratulate?: () => void;
}

export const CaptainAnnouncementRow = React.forwardRef<HTMLDivElement, CaptainAnnouncementRowProps>(
  function CaptainAnnouncementRow(
    {
      className,
      team = "U11 Foxes",
      captain = "Meera S.",
      viceCaptain = "Dev K.",
      season = "Spring 2027",
      onCongratulate,
      ...props
    },
    ref
  ) {
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <FlagIcon className="h-4 w-4 text-primary" aria-hidden />
          <p className="text-sm font-medium text-foreground">Captain announced</p>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {team}, {season}
        </p>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
            <span className="font-medium text-foreground">Captain</span>
            <span className="text-foreground">{captain}</span>
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
            <span className="font-medium text-foreground">Vice-captain</span>
            <span className="text-foreground">{viceCaptain}</span>
          </div>
        </div>
        {!sent && (
          <button
            type="button"
            onClick={() => {
              setSent(true);
              onCongratulate?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Send congratulations
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? `Congratulations sent to ${captain} and ${viceCaptain}.`
            : "Chosen by the coaches for effort and attitude, not just skill."}
        </p>
      </div>
    );
  }
);

export default CaptainAnnouncementRow;
