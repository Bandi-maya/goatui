"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RescheduleBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Old time text. */
  from: string;
  /** New time text. */
  to: string;
  /** Who asked for the change, such as "Dr. Rao". */
  by?: string;
  onAccept?: () => void;
  onDecline?: () => void;
}

/** A banner for a proposed time change. Shows old time struck through next to the new one, with Accept and Decline. Collapses to a one-line result after a choice. */
const RescheduleBanner = React.forwardRef<HTMLDivElement, RescheduleBannerProps>(({ from, to, by, onAccept, onDecline, className, ...props }, ref) => {
  const [done, setDone] = React.useState<"accepted" | "declined" | null>(null);
  return (
    <div ref={ref} role="status" className={cn("w-[34rem] max-w-full rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4", className)} {...props}>
      {done ? <p className="m-0 text-sm font-medium text-foreground">{done === "accepted" ? "New time accepted: " + to : "Change declined. Keeping " + from}</p> : (
        <><p className="m-0 text-sm font-semibold text-foreground">{by ? by + " proposed a new time" : "A new time was proposed"}</p>
          <p className="m-0 mt-1 text-sm tabular-nums"><span className="text-muted-foreground line-through">{from}</span><span aria-hidden className="mx-2 text-muted-foreground">to</span><span className="font-medium text-foreground">{to}</span></p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => { setDone("accepted"); onAccept?.(); }} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Accept</button>
            <button type="button" onClick={() => { setDone("declined"); onDecline?.(); }} className="inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Decline</button></div></>
      )}
    </div>
  );
});
RescheduleBanner.displayName = "RescheduleBanner";

export { RescheduleBanner };
