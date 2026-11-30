"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArtworkInterestRegisterRowProps extends Base {
  /** Artwork title. */
  artwork: string;
  registered: boolean;
  onRegister?: () => void;
}

/** Interest register row. Says Interest registered, or shows a Register interest button. */
export const ArtworkInterestRegisterRow = React.forwardRef<HTMLDivElement, ArtworkInterestRegisterRowProps>(({ artwork, registered, onRegister, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? artwork}</p>

      </div>
      {registered ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Interest registered</span> : <button type="button" onClick={onRegister} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Register interest</button>}
    </div>
  );
});
ArtworkInterestRegisterRow.displayName = "ArtworkInterestRegisterRow";
