import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonFormProps extends React.HTMLAttributes<HTMLDivElement> {
  fields?: number;
  textarea?: boolean;
  actions?: boolean;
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

function Block({ className, shimmer, style }: { className?: string; shimmer?: boolean; style?: React.CSSProperties }) {
  return (
    <div className={clsx("relative overflow-hidden bg-[hsl(var(--muted))]", className)} style={style}>
      {shimmer && <Band />}
    </div>
  );
}

// Form-shaped placeholder: label + control rows, two-column at comfortable
// widths collapsing to one column on phones, with capsule action buttons
// where the real submit/cancel will sit.
const SkeletonForm = React.forwardRef<HTMLDivElement, SkeletonFormProps>((
  { className, fields = 4, textarea = true, actions = true, shimmer = true, ...props },
  ref
) => {
  const n = Math.max(1, Math.min(8, fields));
  const labelWidths = ["32%", "26%", "38%", "22%", "30%", "28%", "35%", "24%"];

  return (
    <div
      ref={ref}
      aria-busy="true"
      aria-label="Loading form"
      className={clsx(
        "w-full rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 sm:p-5",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {Array.from({ length: n }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <Block shimmer={shimmer} className="h-2.5 rounded" style={{ width: labelWidths[i % labelWidths.length] }} />
            <Block shimmer={shimmer} className="h-9 rounded-xl sm:h-10" />
          </div>
        ))}
        {textarea && (
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Block shimmer={shimmer} className="h-2.5 rounded" style={{ width: "28%" }} />
            <Block shimmer={shimmer} className="h-20 rounded-xl sm:h-24" />
          </div>
        )}
      </div>
      {actions && (
        <div className="mt-4 flex justify-end gap-2 sm:mt-5">
          <Block shimmer={shimmer} className="h-9 w-20 rounded-full sm:h-10 sm:w-24" />
          <Block shimmer={shimmer} className="h-9 w-24 rounded-full bg-[hsl(var(--primary))/0.25] sm:h-10 sm:w-28" />
        </div>
      )}
    </div>
  );
});
SkeletonForm.displayName = "SkeletonForm";

export { SkeletonForm };

export default function SkeletonFormDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <SkeletonForm fields={4} />
    </div>
  );
}
