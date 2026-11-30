"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CertificateEarnedTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Course name. */
  course: string;
  /** Student name printed on the certificate. */
  student: string;
  earned: boolean;
  /** Earned date text, for example 14 Mar 2026. */
  earnedOn?: string;
  /** Lessons left, shown when not earned. */
  lessonsLeft?: number;
  /** Shows a Download button when earned. */
  onDownload?: () => void;
}

/** A certificate tile with a placeholder frame: a double border, a seal mark and the name. Earned shows the date and a Download button. Not earned has a dashed frame and says how many lessons are left. */
const CertificateEarnedTile = React.forwardRef<HTMLDivElement, CertificateEarnedTileProps>(({ course, student, earned, earnedOn, lessonsLeft, onDownload, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className={cn("rounded-md p-1", earned ? "border-2 border-foreground" : "border-2 border-dashed border-border")}>
      <div className={cn("flex flex-col items-center gap-1 rounded-sm border px-4 py-5 text-center", earned ? "border-foreground" : "border-border text-muted-foreground")}>
        <svg aria-hidden viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="13" r="8" /><path d="M11 20l-2 9 7-4 7 4-2-9" />{earned && <path d="M12.5 13l2.5 2.5 4.5-5" />}</svg>
        <p className="text-xs font-semibold uppercase tracking-wide">Certificate of completion</p>
        <p className="text-base font-semibold text-foreground">{student}</p>
        <p className="text-sm">{course}</p>
      </div>
    </div>
    <div className="mt-2 flex items-center justify-between gap-2">
      <p className="text-sm font-semibold text-foreground">{earned ? `Earned${earnedOn ? ` ${earnedOn}` : ""}` : `Locked${lessonsLeft !== undefined ? `, ${lessonsLeft} ${lessonsLeft === 1 ? "lesson" : "lessons"} left` : ""}`}</p>
      {earned && onDownload && <button type="button" onClick={onDownload} className="inline-flex min-h-9 items-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Download</button>}
    </div>
  </div>
));
CertificateEarnedTile.displayName = "CertificateEarnedTile";

export { CertificateEarnedTile };
