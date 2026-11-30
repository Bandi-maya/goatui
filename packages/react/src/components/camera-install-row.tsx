"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type InstallState = "planned" | "installed" | "tested";

export interface CameraInstallRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Where the camera goes, for example Rear garden. */
  location: string;
  /** Camera model text. */
  model: string;
  /** Install state. */
  state: InstallState;
  /** Called when the next step button is pressed. Shows while planned or installed. */
  onAdvance?: () => void;
}

const IS: Record<InstallState, { word: string; frame: string; next?: string }> = {
  planned: { word: "Planned", frame: "border-border", next: "Mark installed" },
  installed: { word: "Installed, not tested", frame: "border-primary", next: "Mark tested" },
  tested: { word: "Installed and tested", frame: "border-success" },
};

/** A CCTV camera install row. Location and model, the state in words (Planned, Installed, not tested, Installed and tested) with a frame from the plain, primary and success tokens, and a button for the next step (Mark installed, Mark tested). */
const CameraInstallRow = React.forwardRef<HTMLDivElement, CameraInstallRowProps>(({ location, model, state, onAdvance, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", IS[state].frame, className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{location}</p><p className="text-xs text-muted-foreground">{model}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "tested" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{IS[state].word}</p></div>
    {IS[state].next && onAdvance && <button type="button" onClick={onAdvance} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{IS[state].next}</button>}
  </div>
));
CameraInstallRow.displayName = "CameraInstallRow";

export { CameraInstallRow };
