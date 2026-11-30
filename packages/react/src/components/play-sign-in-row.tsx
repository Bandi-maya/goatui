"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlaySignInState = "expected" | "in" | "out";

export interface PlaySignInRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Child as written. */
  child: string;
  /** Expected, in or out, set by the setting. */
  state: PlaySignInState;
  /** Time signed in, as written. */
  inAt?: string;
  /** Time signed out, as written. */
  outAt?: string;
  /** Called when Sign in is pressed while expected. */
  onSignIn?: () => void;
  /** Called when Sign out is pressed while in. */
  onSignOut?: () => void;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A sign in and out row. The child, the state in words with a frame (Not here yet, In since 08:15, Signed out at 16:40), a tick once in and a dash once out, and a Sign in or Sign out button when a handler is given. The state and times are set by the setting, nothing is recorded here. */
const PlaySignInRow = React.forwardRef<HTMLDivElement, PlaySignInRowProps>(({ child, state, inAt, outAt, onSignIn, onSignOut, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[state === "in" ? "success" : "plain"], state === "expected" && "border-dashed", className)} {...props}>
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{child}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "in" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{state === "expected" ? "Not here yet" : state === "in" ? `In${inAt ? ` since ${inAt}` : ""}` : `Signed out${outAt ? ` at ${outAt}` : ""}`}</p></div>
      {state === "expected" && onSignIn && <button type="button" onClick={onSignIn} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Sign in</button>}
      {state === "in" && onSignOut && <button type="button" onClick={onSignOut} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Sign out</button>}
    </div>
  </div>
));
PlaySignInRow.displayName = "PlaySignInRow";

export { PlaySignInRow };
