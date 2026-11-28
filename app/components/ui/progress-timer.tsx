import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ProgressTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  seconds?: number; // total countdown
  running?: boolean;
  size?: number;
  strokeWidth?: number;
  onComplete?: () => void;
}

// Countdown ring for OTP, session and retry timers. The ring drains smoothly
// (linear, like time) while the number ticks in whole seconds. Resends and
// restarts are the caller's job; onComplete fires once at zero.
const ProgressTimer = React.forwardRef<HTMLDivElement, ProgressTimerProps>((
  { className, seconds = 30, running = true, size = 72, strokeWidth = 6, onComplete, ...props },
  ref
) => {
  const total = Math.max(1, seconds);
  const [left, setLeft] = React.useState(total);
  const doneRef = React.useRef(false);

  React.useEffect(() => {
    setLeft(total);
    doneRef.current = false;
  }, [total]);

  React.useEffect(() => {
    if (!running || left <= 0) return;
    const t = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [running, left]);

  React.useEffect(() => {
    if (left === 0 && !doneRef.current) {
      doneRef.current = true;
      onComplete?.();
    }
  }, [left, onComplete]);

  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const frac = left / total;

  return (
    <div
      ref={ref}
      role="timer"
      aria-valuenow={left}
      className={clsx("relative inline-flex items-center justify-center select-none", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="hsl(var(--muted))" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={left === 0 ? "hsl(var(--destructive, 0 84% 60%))" : "hsl(var(--primary))"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={false}
          animate={{ strokeDashoffset: c - frac * c }}
          transition={{ duration: 0.9, ease: "linear" }}
        />
      </svg>
      <span
        className="absolute font-semibold tabular-nums text-[hsl(var(--foreground))]"
        style={{ fontSize: Math.max(12, size * 0.24) }}
      >
        {left}
      </span>
    </div>
  );
});
ProgressTimer.displayName = "ProgressTimer";

export { ProgressTimer };

export default function ProgressTimerDemo() {
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
      <ProgressTimer seconds={30} size={56} strokeWidth={5} />
      <ProgressTimer seconds={60} size={72} />
      <ProgressTimer seconds={15} size={88} strokeWidth={7} />
    </div>
  );
}
