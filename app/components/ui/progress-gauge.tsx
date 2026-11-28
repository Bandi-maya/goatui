import * as React from "react"
import { motion } from "framer-motion"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface ProgressGaugeProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // 0-100
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  label?: string;
}

// Semicircle gauge: a swept arc over a muted track with the value centred
// under the sweep. The needle-free face keeps it calm; the arc springs to
// new values instead of jumping.
const ProgressGauge = React.forwardRef<HTMLDivElement, ProgressGaugeProps>((
  { className, value = 68, size = 160, strokeWidth = 10, showLabel = true, label, ...props },
  ref
) => {
  const pct = Math.min(100, Math.max(0, value));
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const arcLen = Math.PI * r; // half circumference
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    const start = performance.now();
    const from = display;
    const dur = 600;
    let raf: number;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      setDisplay(from + (pct - from) * eased);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pct]);

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={clsx("relative inline-flex select-none", className)}
      style={{ width: size, height: size / 2 + strokeWidth }}
      {...props}
    >
      <svg width={size} height={size / 2 + strokeWidth} className="overflow-visible">
        {/* track */}
        <path
          d={`M ${strokeWidth / 2} ${cy} A ${r} ${r} 0 0 1 ${size - strokeWidth / 2} ${cy}`}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* value sweep */}
        <motion.path
          d={`M ${strokeWidth / 2} ${cy} A ${r} ${r} 0 0 1 ${size - strokeWidth / 2} ${cy}`}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={arcLen}
          initial={false}
          animate={{ strokeDashoffset: arcLen - (pct / 100) * arcLen }}
          transition={{ type: "spring", stiffness: 90, damping: 22 }}
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center leading-none">
          <span
            className="font-bold tabular-nums text-[hsl(var(--foreground))]"
            style={{ fontSize: Math.max(16, size * 0.16) }}
          >
            {Math.round(display)}%
          </span>
          {label && (
            <span className="mt-1 text-[11px] font-medium text-[hsl(var(--muted-foreground))]">{label}</span>
          )}
        </div>
      )}
    </div>
  );
});
ProgressGauge.displayName = "ProgressGauge";

export { ProgressGauge };

export default function ProgressGaugeDemo() {
  return (
    <div className="flex w-full flex-wrap items-end justify-center gap-6 sm:gap-10">
      <ProgressGauge value={68} size={130} label="CPU" />
      <ProgressGauge value={42} size={160} label="Storage" />
      <ProgressGauge value={91} size={110} strokeWidth={8} />
    </div>
  );
}
