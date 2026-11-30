"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StepPhotoCardProps extends Base {
  /** Step number from 1. */
  step: number;
  title: string;
  /** Photo of the step. A placeholder shows when empty. */
  src?: string;
  onAddPhoto?: () => void;
}

/** Step card with a photo or a dashed placeholder. */
export const StepPhotoCard = React.forwardRef<HTMLDivElement, StepPhotoCardProps>(({ step, title, src, onAddPhoto, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-[12rem] rounded-xl border border-border bg-card p-2", className)} {...props}>
    <div className={cn("grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-md", src ? "" : "border border-dashed border-border bg-muted")}>
      {src ? <img src={src} alt={`Step ${step} photo`} className="h-full w-full object-cover" /> : <p className="m-0 text-xs text-muted-foreground">No photo</p>}
    </div>
    <p className="m-0 mt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Step {step}</p>
    <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
    {onAddPhoto && !src && <button type="button" onClick={onAddPhoto} aria-label={`Add photo to step ${step}`} className="mt-2 h-8 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add photo</button>}
  </div>
));
StepPhotoCard.displayName = "StepPhotoCard";
