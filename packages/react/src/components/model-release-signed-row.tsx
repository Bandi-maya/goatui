"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ModelReleaseSignedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  model?: string;
  scope?: string;
  signed?: boolean;
  signedOn?: string;
}

/** Model release signed row: who the release covers, its usage scope and whether it is signed. */
export const ModelReleaseSignedRow = React.forwardRef<HTMLDivElement, ModelReleaseSignedRowProps>(function ModelReleaseSignedRow(
  { className, model = "Rhea Kapoor", scope = "Portfolio and social media, no paid ads", signed = true, signedOn = "Signed 28 Nov", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{model}</p>
        <p className="break-words text-xs text-muted-foreground">{scope}{signed ? ` · ${signedOn}` : ""}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium", signed ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{signed ? "Release signed" : "Release missing"}</span>
    </div>
  );
});
