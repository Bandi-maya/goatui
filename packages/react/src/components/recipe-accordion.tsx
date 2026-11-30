"use client";

import * as React from "react";
import { cn, motion, Reveal, SPRING_SOFT, headBase, focusRing, useIds, useT, KitIcon } from "../lib/accordion-kit";

export interface RecipeStep {
  value: string;
  title: string;
  /** Length of the step in seconds. */
  seconds: number;
  content: React.ReactNode;
}

export interface RecipeAccordionProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange"> {
  steps: readonly RecipeStep[];
  /** Called with the step value when a step is checked off or its timer runs out. */
  onStepDone?: (value: string) => void;
}

export function formatClock(total: number): string {
  const s = Math.max(0, Math.ceil(total));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Ring({ fraction }: { fraction: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <circle cx="12" cy="12" r={r} fill="none" strokeWidth="2.5" className="stroke-muted" />
      <motion.circle cx="12" cy="12" r={r} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={c} animate={{ strokeDashoffset: c * (1 - fraction) }} transition={{ type: "spring", stiffness: 120, damping: 24 }} transform="rotate(-90 12 12)" className="stroke-primary" />
    </svg>
  );
}

/** Timed steps. The open step has a start timer, its ring fills as time passes and finishing it opens the next step. */
const RecipeAccordion = React.forwardRef<HTMLOListElement, RecipeAccordionProps>(({ steps, onStepDone, className, ...props }, ref) => {
  const [current, setCurrent] = React.useState(0);
  const [done, setDone] = React.useState<Set<number>>(new Set());
  const [elapsed, setElapsed] = React.useState(0);
  const [running, setRunning] = React.useState(false);
  const ids = useIds();
  const t = useT();
  const doneRef = React.useRef<(i: number) => void>(() => {});
  const finish = (i: number) => {
    setDone((prev) => new Set(prev).add(i));
    onStepDone?.(steps[i].value);
    setRunning(false);
    setElapsed(0);
    if (i === current && current < steps.length - 1) setCurrent(current + 1);
  };
  doneRef.current = finish;
  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  React.useEffect(() => {
    const s = steps[current];
    if (running && s && elapsed >= s.seconds) doneRef.current(current);
  }, [elapsed, running, current, steps]);
  const open = (i: number) => {
    setCurrent(i);
    setRunning(false);
    setElapsed(0);
  };
  return (
    <ol ref={ref} className={cn("w-full rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      {steps.map((s, i) => {
        const isDone = done.has(i);
        const isCurrent = current === i && !isDone;
        const left = isCurrent ? s.seconds - elapsed : s.seconds;
        const fraction = isDone ? 1 : isCurrent ? elapsed / s.seconds : 0;
        return (
          <li key={s.value} className="list-none border-b border-border last:border-b-0">
            <div className="flex items-center">
              <h3 className="flex-1">
                <button type="button" id={ids.h(i)} aria-expanded={isCurrent} aria-controls={ids.p(i)} onClick={() => open(i)} className={cn(headBase, "px-4")}>
                  <Ring fraction={fraction} />
                  <span className={cn("flex-1", isDone && "text-muted-foreground line-through")}>{s.title}</span>
                  <span className="text-xs tabular-nums text-muted-foreground">{formatClock(left)}</span>
                </button>
              </h3>
              <button type="button" role="checkbox" aria-checked={isDone} aria-label={`Mark ${s.title} done`} onClick={() => finish(i)} className={cn("mr-3 grid h-11 w-11 place-items-center", focusRing)}>
                <span className={cn("grid h-5 w-5 place-items-center rounded-md border", isDone ? "border-primary bg-primary text-primary-foreground" : "border-input")}>{isDone && <KitIcon name="check" size={11} />}</span>
              </button>
            </div>
            <Reveal open={isCurrent} id={ids.p(i)} labelledBy={ids.h(i)}>
              <div className="flex items-start gap-3 px-4 pb-4">
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{s.content}</p>
                <motion.button type="button" whileTap={{ scale: 0.96 }} transition={t(SPRING_SOFT)} onClick={() => setRunning((r) => !r)} className={cn("flex min-h-11 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground", focusRing)}>
                  <KitIcon name={running ? "pause" : "play"} size={13} />
                  {running ? "Pause" : "Start"}
                </motion.button>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
});
RecipeAccordion.displayName = "RecipeAccordion";

export { RecipeAccordion };
