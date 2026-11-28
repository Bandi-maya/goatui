import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: number;
  columns?: number;
  shimmer?: boolean;
}

function Band() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-y-0 w-1/2 -skew-x-12"
      style={{
        background:
          "linear-gradient(90deg, transparent, hsl(var(--foreground) / 0.08), transparent)",
      }}
      animate={{ left: ["-50%", "100%"] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function Cell({ className, shimmer }: { className?: string; shimmer?: boolean }) {
  return (
    <div className={clsx("relative h-3 overflow-hidden rounded-md bg-[hsl(var(--muted))]", className)}>
      {shimmer && <Band />}
    </div>
  );
}

// Table-shaped placeholder. The first column reads as the primary cell
// (wider, with a leading mark); trailing columns narrow to the right. On
// small screens the last columns drop out instead of crushing.
const SkeletonTable = React.forwardRef<HTMLDivElement, SkeletonTableProps>((
  { className, rows = 5, columns = 4, shimmer = true, ...props },
  ref
) => {
  const cols = Math.max(2, Math.min(6, columns));
  const rowsN = Math.max(1, Math.min(12, rows));

  return (
    <div
      ref={ref}
      aria-busy="true"
      aria-label="Loading table"
      className={clsx(
        "w-full overflow-hidden rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))]",
        className
      )}
      {...props}
    >
      {/* header */}
      <div
        className="grid items-center gap-3 border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))/0.4] px-3 py-3 sm:gap-4 sm:px-4"
        style={{ gridTemplateColumns: `2fr repeat(${cols - 1}, 1fr)` }}
      >
        {Array.from({ length: cols }).map((_, i) => (
          <Cell key={i} shimmer={shimmer} className={clsx("h-2.5 opacity-70", i > 1 && "hidden sm:block")} />
        ))}
      </div>
      {/* body */}
      {Array.from({ length: rowsN }).map((_, r) => (
        <div
          key={r}
          className={clsx(
            "grid items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4",
            r < rowsN - 1 && "border-b border-[hsl(var(--border))/0.6]"
          )}
          style={{ gridTemplateColumns: `2fr repeat(${cols - 1}, 1fr)` }}
        >
          <div className="flex items-center gap-2.5">
            <Cell shimmer={shimmer} className="h-6 w-6 shrink-0 rounded-full" />
            <Cell shimmer={shimmer} className="flex-1" />
          </div>
          {Array.from({ length: cols - 1 }).map((_, c) => (
            <Cell key={c} shimmer={shimmer} className={clsx(c > 0 && "hidden sm:block")} />
          ))}
        </div>
      ))}
    </div>
  );
});
SkeletonTable.displayName = "SkeletonTable";

export { SkeletonTable };

export default function SkeletonTableDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <SkeletonTable rows={4} columns={4} />
    </div>
  );
}
