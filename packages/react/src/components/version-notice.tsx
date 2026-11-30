"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VersionNoticeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Version being read. */
  current: string;
  latest: string;
  /** Called when "Go to latest" is pressed. */
  onGoLatest?: () => void;
  /** Whether the notice can be dismissed. */
  dismissible?: boolean;
}

/** A banner for old docs: "You are reading v2. The latest is v3." with a Go to latest button. Renders nothing when the versions match. */
const VersionNotice = React.forwardRef<HTMLDivElement, VersionNoticeProps>(({ current, latest, onGoLatest, dismissible = true, className, ...props }, ref) => {
  const [gone, setGone] = React.useState(false);
  if (current === latest || gone) return null;
  return (
    <div ref={ref} role="status" className={cn("flex w-[40rem] max-w-full flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-amber-500/50 bg-amber-500/10 py-2 pl-4 pr-2", className)} {...props}>
      <p className="m-0 min-w-0 flex-1 basis-48 text-sm text-foreground">You are reading <strong>{current}</strong>. The latest version is <strong>{latest}</strong>.</p>
      <button type="button" onClick={onGoLatest} className="inline-flex h-11 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Go to latest</button>
      {dismissible && <button type="button" aria-label="Dismiss" onClick={() => setGone(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden><path d="M2.500 2.500l7 7M9.500 2.500l-7 7" /></svg></button>}
    </div>
  );
});
VersionNotice.displayName = "VersionNotice";
export { VersionNotice };
