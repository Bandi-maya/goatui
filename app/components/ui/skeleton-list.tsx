import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: number;
  avatar?: boolean;
  accessory?: boolean;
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

// Chat/contact-list shaped placeholder: avatar, two natural-width lines, and
// a trailing accessory (timestamp / chevron block) per row.
const SkeletonList = React.forwardRef<HTMLDivElement, SkeletonListProps>((
  { className, items = 4, avatar = true, accessory = true, shimmer = true, ...props },
  ref
) => {
  const n = Math.max(1, Math.min(10, items));
  // varied line widths so rows do not look stamped
  const primary = ["72%", "58%", "80%", "66%", "76%", "52%", "70%", "61%", "84%", "68%"];
  const secondary = ["45%", "60%", "38%", "52%", "41%", "63%", "48%", "57%", "35%", "50%"];

  return (
    <div
      ref={ref}
      aria-busy="true"
      aria-label="Loading list"
      className={clsx(
        "w-full divide-y divide-[hsl(var(--border))/0.6] overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]",
        className
      )}
      {...props}
    >
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-3 py-3 sm:px-4">
          {avatar && <Block shimmer={shimmer} className="h-9 w-9 shrink-0 rounded-full sm:h-10 sm:w-10" />}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Block shimmer={shimmer} className="h-3 rounded-md" style={{ width: primary[i % primary.length] }} />
            <Block shimmer={shimmer} className="h-2.5 rounded-md opacity-80" style={{ width: secondary[i % secondary.length] }} />
          </div>
          {accessory && <Block shimmer={shimmer} className="h-2.5 w-9 shrink-0 rounded-md opacity-70" />}
        </div>
      ))}
    </div>
  );
});
SkeletonList.displayName = "SkeletonList";

export { SkeletonList };

export default function SkeletonListDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <SkeletonList items={4} />
    </div>
  );
}
