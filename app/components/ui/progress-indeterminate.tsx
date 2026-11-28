import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ProgressIndeterminateProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  size?: "sm" | "default";
}

// Indeterminate linear bar for work with no measurable total (syncing,
// connecting, waiting on a server). The slide is a smooth accelerate-cruise-
// decelerate loop instead of a linear conveyor, which keeps it from feeling
// mechanical. Optional label sits above the track.
const ProgressIndeterminate = React.forwardRef<HTMLDivElement, ProgressIndeterminateProps>((
  { className, label, size = "default", ...props },
  ref
) => {
  return (
    <div ref={ref} className={clsx("w-full", className)} {...props}>
      {label && (
        <p className="mb-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))]">{label}</p>
      )}
      <div
        role="progressbar"
        aria-label={label || "Loading"}
        className={clsx(
          "relative w-full overflow-hidden rounded-full bg-[hsl(var(--muted))]",
          size === "sm" ? "h-1" : "h-1.5"
        )}
      >
        <motion.span
          className="absolute inset-y-0 w-2/5 rounded-full bg-[hsl(var(--primary))]"
          animate={{ x: ["-110%", "260%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: [0.45, 0.05, 0.55, 0.95] }}
        />
      </div>
    </div>
  );
});
ProgressIndeterminate.displayName = "ProgressIndeterminate";

export { ProgressIndeterminate };

export default function ProgressIndeterminateDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-5 sm:gap-6">
      <ProgressIndeterminate label="Syncing your library" />
      <ProgressIndeterminate label="Connecting to server" size="sm" />
      <ProgressIndeterminate />
    </div>
  );
}
