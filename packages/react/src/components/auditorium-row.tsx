"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AuditoriumRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Screen or auditorium name, for example Screen 4. */
  name: string;
  /** Seat count. */
  seats: number;
  /** Screen size text, for example 18 m wide. */
  screen?: string;
  /** Sound format text. */
  sound?: string;
  /** Floor or level text. */
  level?: string;
  /** Feature tags, for example Recliners. */
  tags?: string[];
}

/** A screen and auditorium row. Name, seat count in words, screen size, sound and level, and feature tags. A plain frame, every fact is a prop. */
const AuditoriumRow = React.forwardRef<HTMLDivElement, AuditoriumRowProps>(({ name, seats, screen, sound, level, tags, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{name}</p><p className="text-xs font-semibold text-foreground">{seats} {seats === 1 ? "seat" : "seats"}</p></div>
    <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-xs">
      {screen && (<><dt className="text-muted-foreground">Screen</dt><dd className="text-foreground">{screen}</dd></>)}
      {sound && (<><dt className="text-muted-foreground">Sound</dt><dd className="text-foreground">{sound}</dd></>)}
      {level && (<><dt className="text-muted-foreground">Level</dt><dd className="text-foreground">{level}</dd></>)}
    </dl>
    {tags && tags.length > 0 && <ul className="mt-1.5 flex flex-wrap gap-1">{tags.map((t) => <li key={t} className="rounded-md border-2 border-border px-1.5 py-0.5 text-xs text-foreground">{t}</li>)}</ul>}
  </div>
));
AuditoriumRow.displayName = "AuditoriumRow";

export { AuditoriumRow };
