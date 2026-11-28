import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface BufferProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // played, 0-100
  buffered?: number; // downloaded, 0-100 (>= value)
  showThumb?: boolean;
  size?: "sm" | "default" | "lg";
}

const HEIGHTS = { sm: "h-1", default: "h-1.5", lg: "h-2.5" } as const;

// Media-style bar: a played range over a buffered range over the track, with
// a playhead thumb. The thumb scales up on hover like a real video player.
const BufferProgress = React.forwardRef<HTMLDivElement, BufferProgressProps>((
  { className, value = 34, buffered = 62, showThumb = true, size = "default", ...props },
  ref
) => {
  const played = Math.min(100, Math.max(0, value));
  const buff = Math.min(100, Math.max(played, buffered));
  const [hover, setHover] = React.useState(false);

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={Math.round(played)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={clsx("group relative w-full py-2", className)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...props}
    >
      <div className={clsx("relative w-full overflow-hidden rounded-full bg-[hsl(var(--muted))]", HEIGHTS[size])}>
        {/* buffered */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[hsl(var(--foreground)/0.18)]"
          initial={false}
          animate={{ width: `${buff}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
        />
        {/* played */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[hsl(var(--primary))]"
          initial={false}
          animate={{ width: `${played}%` }}
          transition={{ type: "spring", stiffness: 160, damping: 26 }}
        />
      </div>
      {showThumb && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute top-1/2 rounded-full bg-[hsl(var(--primary))] shadow-[0_1px_4px_hsl(var(--foreground)/0.25)]"
          style={{ height: 12, width: 12, y: "-50%" }}
          initial={false}
          animate={{ left: `calc(${played}% - 6px)`, scale: hover ? 1.25 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
        />
      )}
    </div>
  );
});
BufferProgress.displayName = "BufferProgress";

export { BufferProgress };

export default function BufferProgressDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <BufferProgress value={34} buffered={62} />
      <BufferProgress value={71} buffered={88} size="lg" />
      <BufferProgress value={12} buffered={30} size="sm" showThumb={false} />
    </div>
  );
}
