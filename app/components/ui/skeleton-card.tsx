import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonCardProps extends React.HTMLAttributes<HTMLDivElement> {
  media?: boolean;
  avatar?: boolean;
  lines?: number;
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

// A card-shaped placeholder that mirrors the layout of the content it
// replaces, so the page doesn't jump when real data arrives. Fluid width:
// fills its container and wraps cleanly at phone sizes.
const SkeletonCard = React.forwardRef<HTMLDivElement, SkeletonCardProps>((
  { className, media = true, avatar = true, lines = 3, actions = true, shimmer = true, ...props },
  ref
) => {
  const lineWidths = Array.from({ length: Math.max(1, lines) }).map((_, i) =>
    i === lines - 1 ? "58%" : i % 3 === 1 ? "88%" : "100%"
  );

  return (
    <div
      ref={ref}
      aria-busy="true"
      aria-label="Loading content"
      className={clsx(
        "w-full overflow-hidden rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 sm:p-4",
        className
      )}
      {...props}
    >
      {media && <Block shimmer={shimmer} className="mb-3 aspect-[16/9] w-full rounded-xl sm:mb-4" />}
      <div className="flex items-start gap-3">
        {avatar && <Block shimmer={shimmer} className="h-9 w-9 shrink-0 rounded-full sm:h-10 sm:w-10" />}
        <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1">
          {lineWidths.map((w, i) => (
            <Block
              key={i}
              shimmer={shimmer}
              className={clsx("rounded-md", i === 0 ? "h-3.5" : "h-3")}
              style={{ width: w }}
            />
          ))}
        </div>
      </div>
      {actions && (
        <div className="mt-3 flex gap-2 sm:mt-4">
          <Block shimmer={shimmer} className="h-8 w-20 rounded-full" />
          <Block shimmer={shimmer} className="h-8 w-20 rounded-full" />
        </div>
      )}
    </div>
  );
});
SkeletonCard.displayName = "SkeletonCard";

export { SkeletonCard };

export default function SkeletonCardDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <SkeletonCard />
      <SkeletonCard media={false} actions={false} lines={4} />
    </div>
  );
}
