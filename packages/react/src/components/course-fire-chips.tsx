"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CourseFireState = "held" | "fired" | "ready" | "served";

export interface CourseFireChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  courses?: { name: string; state: CourseFireState }[];
  onFire?: (course: string) => void;
}

const STATE_META: Record<CourseFireState, { label: string; tone: string; active: string }> = {
  held: { label: "Held", tone: "border-border bg-muted text-muted-foreground", active: "border-primary bg-primary/10 text-primary" },
  fired: { label: "Fired", tone: "border-border bg-muted text-muted-foreground", active: "border-warning bg-warning/10 text-warning" },
  ready: { label: "Ready", tone: "border-border bg-muted text-muted-foreground", active: "border-success bg-success/10 text-success" },
  served: { label: "Served", tone: "border-border bg-muted text-muted-foreground", active: "border-border bg-muted text-muted-foreground" },
};

const ORDER: CourseFireState[] = ["held", "fired", "ready", "served"];

const DEMO: { name: string; state: CourseFireState }[] = [
  { name: "Starters", state: "served" },
  { name: "Mains", state: "fired" },
  { name: "Desserts", state: "held" },
];

/** Course fire status chips: advance each course through held, fired, ready, served. */
export const CourseFireChips = React.forwardRef<HTMLDivElement, CourseFireChipsProps>(function CourseFireChips(
  { className, courses = DEMO, onFire, ...props }, ref
) {
  const [states, setStates] = React.useState(() => Object.fromEntries(courses.map((c) => [c.name, c.state])));
  const advance = (name: string) => {
    const cur = states[name] ?? "held";
    const next = ORDER[Math.min(ORDER.indexOf(cur) + 1, ORDER.length - 1)];
    setStates((s) => ({ ...s, [name]: next }));
    onFire?.(name);
  };
  return (
    <div ref={ref} className={cn("flex w-full flex-wrap items-center gap-1.5", className)} role="group" aria-label="Course fire status" {...props}>
      {courses.map((c) => {
        const st = states[c.name] ?? "held";
        const meta = STATE_META[st];
        const done = st === "served";
        return (
          <button
            key={c.name}
            type="button"
            disabled={done}
            onClick={() => advance(c.name)}
            aria-label={done ? `${c.name} served` : `${c.name}: ${meta.label}. Activate to advance`}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
              meta.active,
              !done && "hover:brightness-110",
              done && "opacity-70",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            )}
          >
            {c.name} · {meta.label}
          </button>
        );
      })}
    </div>
  );
});
