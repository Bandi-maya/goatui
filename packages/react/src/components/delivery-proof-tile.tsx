"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface DeliveryProofTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Photo URL. Without it a no photo state shows. */
  src?: string;
  alt?: string;
  /** For example "Left at front door". */
  place: string;
  /** For example "Delivered Dec 3, 2:14 PM". */
  time: string;
  onOpen?: () => void;
  onReportProblem?: () => void;
}

/** Delivery proof photo with where and when. The photo opens full size when onOpen is set. */
export const DeliveryProofTile = React.forwardRef<HTMLDivElement, DeliveryProofTileProps>(({ src, alt = "Photo of the delivered package", place, time, onOpen, onReportProblem, className, label, ...props }, ref) => {
  const [failed, setFailed] = React.useState(false);
  const photo = src && !failed;
  const frame = "relative block aspect-video w-full overflow-hidden bg-muted";
  const img = photo ? <img src={src} alt={alt} onError={() => setFailed(true)} className="block h-full w-full object-cover" /> : <span className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">No delivery photo</span>;
  return (
    <figure ref={ref as React.Ref<HTMLDivElement>} aria-label={label} className={cn("m-0 box-border w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card", className)} {...(props as React.HTMLAttributes<HTMLElement>)}>
      {photo && onOpen ? <button type="button" onClick={onOpen} aria-label="Open delivery photo" className={cn(frame, "appearance-none border-0 p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset")}>{img}</button> : <div className={frame}>{img}</div>}
      <figcaption className="flex items-center justify-between gap-2 p-3"><span className="grid"><span className="text-sm font-semibold text-foreground">{place}</span><span className="text-xs text-muted-foreground">{time}</span></span>{onReportProblem && <button type="button" onClick={onReportProblem} className="h-8 shrink-0 appearance-none rounded-md border border-border bg-transparent px-2.5 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Report a problem</button>}</figcaption>
    </figure>
  );
});
DeliveryProofTile.displayName = "DeliveryProofTile";
