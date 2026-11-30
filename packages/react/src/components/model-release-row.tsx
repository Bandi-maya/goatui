"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ReleaseState = "not-sent" | "sent" | "signed" | "declined";

export interface ModelReleaseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Model or sitter name. */
  person: string;
  /** Release state. */
  state: ReleaseState;
  /** Whether the person is under 18, which needs a guardian signature. */
  minor?: boolean;
  /** Called when Send release is pressed, shown while not sent. */
  onSend?: () => void;
}

const R: Record<ReleaseState, { word: string; cls: string }> = {
  "not-sent": { word: "Release not sent", cls: "border-dashed border-warning" },
  sent: { word: "Sent, waiting for a signature", cls: "border-primary" },
  signed: { word: "Signed", cls: "border-success" },
  declined: { word: "Declined, do not publish", cls: "border-destructive" },
};

/** A model release status row. Person, a state in words (Release not sent, Sent, Signed, Declined, do not publish) with a frame from the warning, primary, success and destructive tokens, a Guardian must sign line for minors, and a Send release button while not sent. */
const ModelReleaseRow = React.forwardRef<HTMLDivElement, ModelReleaseRowProps>(({ person, state, minor, onSend, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", R[state].cls, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{person}</p>{minor && <p className="text-xs text-muted-foreground">Under 18, a guardian must sign</p>}<p role="status" className="mt-1 text-xs font-semibold text-foreground">{R[state].word}</p></div>
    {state === "not-sent" && <button type="button" onClick={onSend} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Send release</button>}
  </div>
));
ModelReleaseRow.displayName = "ModelReleaseRow";

export { ModelReleaseRow };
