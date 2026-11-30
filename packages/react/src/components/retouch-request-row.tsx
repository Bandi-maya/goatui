"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RetouchState = "requested" | "in-progress" | "done" | "needs-info";

export interface RetouchRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Image reference, for example IMG_2041. */
  image: string;
  /** What the client asked for. */
  request: string;
  /** Request state. */
  state: RetouchState;
  /** Called when Ask a question is pressed, shown while more info is needed. */
  onAsk?: () => void;
}

const RT: Record<RetouchState, { word: string; cls: string }> = {
  requested: { word: "Requested", cls: "border-border" },
  "in-progress": { word: "In progress", cls: "border-primary" },
  done: { word: "Done", cls: "border-success" },
  "needs-info": { word: "Needs more info from you", cls: "border-warning" },
};

/** A retouch request row. Image reference and what was asked, a state in words (Requested, In progress, Done, Needs more info) with a frame from the primary, success and warning tokens, and an Ask a question button when more info is needed. */
const RetouchRequestRow = React.forwardRef<HTMLDivElement, RetouchRequestRowProps>(({ image, request, state, onAsk, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", RT[state].cls, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="font-mono text-xs font-semibold text-foreground">{image}</p><p className="break-words text-sm text-foreground">{request}</p><p role="status" className="mt-1 text-xs font-semibold text-foreground">{RT[state].word}</p></div>
    {state === "needs-info" && <button type="button" onClick={onAsk} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Ask a question</button>}
  </div>
));
RetouchRequestRow.displayName = "RetouchRequestRow";

export { RetouchRequestRow };
