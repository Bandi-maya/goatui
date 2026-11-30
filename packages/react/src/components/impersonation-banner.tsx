"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ImpersonationBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Person being viewed as. */
  userName: string;
  /** Admin who started the session. */
  admin: string;
  /** Seconds left before the session ends on its own. */
  secondsLeft?: number;
  readOnly?: boolean;
  onEnd?: () => void;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A banner shown while an admin views the product as another user. It is a solid inverted bar so it cannot be mistaken for content, names both people, shows a countdown and always has an End session button. */
const ImpersonationBanner = React.forwardRef<HTMLDivElement, ImpersonationBannerProps>(({ userName, admin, secondsLeft, readOnly = true, onEnd, className, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 border-b-2 border-foreground bg-foreground px-4 py-2 text-background", className)} {...props}>
    <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10" cy="7" r="3.2" /><path d="M3.5 17c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5" /></svg>
    <p className="min-w-0 flex-1 text-sm"><b>Viewing as {userName}.</b> Signed in as {admin}. {readOnly ? "Read only, no changes can be made." : "Changes are saved to this account."}</p>
    {secondsLeft !== undefined && <span className="text-sm tabular-nums">Ends in {clock(secondsLeft)}</span>}
    <button type="button" onClick={onEnd} className={cn("min-h-10 rounded-md border-2 border-background bg-background px-4 text-sm font-semibold text-foreground active:scale-[0.96]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>End session</button>
  </div>
));
ImpersonationBanner.displayName = "ImpersonationBanner";

export { ImpersonationBanner };
