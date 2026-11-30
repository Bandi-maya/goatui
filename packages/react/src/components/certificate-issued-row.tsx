"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CertificateIssuedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Student name. */
  student: string;
  /** Course completed. */
  course: string;
  /** Issue date text. */
  issuedOn: string;
  /** Final grade percent. */
  grade: number;
  /** Whether the certificate has been emailed. */
  emailed: boolean;
  /** Called when Send email is pressed. */
  onSend?: () => void;
}

/** A certificate issued row. Student, course and issue date, the grade, and a delivery state in words (Emailed, Not emailed yet) with a Send email button until it has gone out. */
const CertificateIssuedRow = React.forwardRef<HTMLDivElement, CertificateIssuedRowProps>(({ student, course, issuedOn, grade, emailed, onSend, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", emailed ? "border-border" : "border-dashed border-foreground", className)} {...props}>
    <div className="min-w-[9rem] flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{student}</p>
      <p className="text-xs text-muted-foreground">{course}, issued {issuedOn}, grade {grade}%</p>
      <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", emailed ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground")}>{emailed && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{emailed ? "Emailed" : "Not emailed yet"}</p>
    </div>
    {!emailed && <button type="button" onClick={onSend} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Send email</button>}
  </div>
));
CertificateIssuedRow.displayName = "CertificateIssuedRow";

export { CertificateIssuedRow };
