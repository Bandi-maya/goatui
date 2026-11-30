"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExifFact {
  id: string;
  label: string;
  value: string;
}

const DEFAULT_FACTS: ExifFact[] = [
  { id: "camera", label: "Camera", value: "Pixel 8 Pro" },
  { id: "lens", label: "Lens", value: "24mm f/1.7" },
  { id: "iso", label: "ISO", value: "80" },
  { id: "shutter", label: "Shutter", value: "1/240s" },
];

/** EXIF strip for a photo: camera, lens, exposure facts. */
export interface ExifInfoRowProps extends React.HTMLAttributes<HTMLDivElement> {
  takenAt?: string;
  facts?: ExifFact[];
}

export const ExifInfoRow = React.forwardRef<HTMLDivElement, ExifInfoRowProps>(
  function ExifInfoRow(
    { className, takenAt = "23 Nov 2025, 6:42 PM", facts = DEFAULT_FACTS, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs text-muted-foreground">Taken {takenAt}</p>
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.id}>
              <dt className="text-[10px] uppercase tracking-[0.06em] text-muted-foreground">{f.label}</dt>
              <dd className="text-sm font-medium text-foreground tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
);

export default ExifInfoRow;
