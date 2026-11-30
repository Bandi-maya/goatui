"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExamMaterialsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  exam?: string;
  allowed?: string[];
  banned?: string[];
}

/** Exam materials row: what is allowed and banned in the hall. */
export const ExamMaterialsRow = React.forwardRef<HTMLDivElement, ExamMaterialsRowProps>(function ExamMaterialsRow(
  {
    className,
    exam = "Maths Paper 2",
    allowed = ["Approved calculator", "Geometry set", "Blue or black pen"],
    banned = ["Phone", "Smart watch", "Notes"],
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{exam} <span className="font-normal text-muted-foreground">· hall rules</span></p>
      <div className="mt-1.5 space-y-1 text-xs leading-relaxed">
        <p className="break-words text-muted-foreground">
          <span className="font-medium text-success">Allowed: </span>{allowed.join(" · ")}
        </p>
        <p className="break-words text-muted-foreground">
          <span className="font-medium text-destructive">Not allowed: </span>{banned.join(" · ")}
        </p>
      </div>
    </div>
  );
});
