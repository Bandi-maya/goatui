import * as React from "react";
import { cn } from "../lib/utils";

export interface SprintVelocity { sprint: string; committed: number; completed: number }
export interface VelocityTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  sprints: SprintVelocity[];
  /** Name of the unit, such as "points". */
  unit?: string;
}

/** A velocity tile: a pair of bars per sprint, committed in outline and completed filled, with the average beside the heading. A hidden table gives the same numbers to assistive tech. */
const VelocityTile = React.forwardRef<HTMLElement, VelocityTileProps>(({ sprints, unit = "points", className, ...props }, ref) => {
  const max = Math.max(1, ...sprints.flatMap((s) => [s.committed, s.completed]));
  const avg = sprints.length ? Math.round(sprints.reduce((a, s) => a + s.completed, 0) / sprints.length) : 0;
  return (
    <section ref={ref} aria-label="Velocity" className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">Velocity</h3><p className="m-0 text-xs tabular-nums text-muted-foreground">avg {avg} {unit}</p></div>
      <ul aria-hidden className="m-0 mt-3 flex h-24 list-none items-end gap-2 p-0">
        {sprints.map((s) => (
          <li key={s.sprint} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
            <span className="flex h-full w-full items-end justify-center gap-0.5"><span className="w-1/2 max-w-3 rounded-t-full border border-muted-foreground/50" style={{ height: (s.committed / max) * 100 + "%" }} /><span className={cn("w-1/2 max-w-3 rounded-t-full", s.completed >= s.committed ? "bg-emerald-500" : "bg-sky-500")} style={{ height: (s.completed / max) * 100 + "%" }} /></span>
            <span className="text-[10px] text-muted-foreground">{s.sprint}</span>
          </li>
        ))}
      </ul>
      <div className="sr-only"><table><caption>Committed and completed {unit} per sprint</caption><thead><tr><th>Sprint</th><th>Committed</th><th>Completed</th></tr></thead><tbody>{sprints.map((s) => <tr key={s.sprint}><td>{s.sprint}</td><td>{s.committed}</td><td>{s.completed}</td></tr>)}</tbody></table></div>
      <p aria-hidden className="m-0 mt-2 flex gap-3 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full border border-muted-foreground/60" />Committed</span><span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-sky-500" />Completed</span></p>
    </section>
  );
});
VelocityTile.displayName = "VelocityTile";
export { VelocityTile };
