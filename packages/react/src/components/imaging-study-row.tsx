"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ImagingStudyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  study?: string;
  bodyPart?: string;
  petName?: string;
  date?: string;
  status?: "scheduled" | "reading" | "reported";
}

const STATUS_META = {
  scheduled: { label: "Scheduled", tone: "bg-muted text-muted-foreground" },
  reading: { label: "With radiologist", tone: "bg-warning/10 text-warning" },
  reported: { label: "Report ready", tone: "bg-success/10 text-success" },
} as const;

/** Imaging study row: x-ray or ultrasound study with reporting status. */
export const ImagingStudyRow = React.forwardRef<HTMLDivElement, ImagingStudyRowProps>(function ImagingStudyRow(
  {
    className,
    study = "X-ray, 2 views",
    bodyPart = "Right hind leg",
    petName = "Miso",
    date = "Today, 11:40",
    status = "reported",
    ...props
  },
  ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{study} <span className="font-normal text-muted-foreground">· {bodyPart}</span></p>
        <p className="break-words text-xs text-muted-foreground">{petName} · {date}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</span>
    </div>
  );
});
