import * as React from "react"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { StarIcon } from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface RatingStarsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number; // 0-max, supports halves for display
  max?: number;
  onRate?: (value: number) => void; // makes it interactive
  size?: "sm" | "default" | "lg";
}

const PX = { sm: 16, default: 20, lg: 28 } as const;

// Star rating: read-only display with half-star precision, or an input when
// onRate is passed. The chosen star pops with a spring; hover previews the
// would-be rating. Filled stars use the warning token (amber), not a
// hardcoded yellow.
const RatingStars = React.forwardRef<HTMLDivElement, RatingStarsProps>((
  { className, value = 0, max = 5, onRate, size = "default", ...props },
  ref
) => {
  const [hover, setHover] = React.useState<number | null>(null);
  const interactive = !!onRate;
  const px = PX[size] || PX.default;
  const shown = hover ?? value;
  const amber = "hsl(var(--warning, 38 92% 50%))";

  return (
    <div
      ref={ref}
      role={interactive ? "radiogroup" : "img"}
      aria-label={`Rating ${value} out of ${max}`}
      className={clsx("inline-flex items-center gap-0.5", className)}
      onMouseLeave={() => setHover(null)}
      {...props}
    >
      {Array.from({ length: max }).map((_, i) => {
        const idx = i + 1;
        const fill = Math.max(0, Math.min(1, shown - i)); // 0..1 for half stars
        const star = (
          <span className="relative inline-block" style={{ width: px, height: px }}>
            <HugeiconsIcon
              icon={StarIcon}
              size={px}
              strokeWidth={1.5}
              className="absolute inset-0 text-[hsl(var(--muted-foreground))/0.4]"
            />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <span style={{ color: amber, fill: amber }} className="absolute inset-0" >
                <HugeiconsIcon icon={StarIcon} size={px} strokeWidth={1.5} style={{ fill: amber }} />
              </span>
            </span>
          </span>
        );
        if (!interactive) return <span key={i}>{star}</span>;
        return (
          <motion.button
            key={i}
            type="button"
            role="radio"
            aria-checked={value === idx}
            aria-label={`Rate ${idx} of ${max}`}
            className="cursor-pointer p-0.5"
            onMouseEnter={() => setHover(idx)}
            onFocus={() => setHover(idx)}
            onBlur={() => setHover(null)}
            onClick={() => onRate(idx)}
            whileTap={{ scale: 0.8 }}
            animate={{ scale: hover === idx ? 1.2 : 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            {star}
          </motion.button>
        );
      })}
    </div>
  );
});
RatingStars.displayName = "RatingStars";

export { RatingStars };

export default function RatingStarsDemo() {
  const [rating, setRating] = React.useState(3);
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 sm:gap-5">
      <RatingStars value={rating} onRate={setRating} size="lg" />
      <p className="text-xs text-[hsl(var(--muted-foreground))]">You rated {rating} of 5</p>
      <div className="flex items-center gap-2">
        <RatingStars value={4.5} size="sm" />
        <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">4.5 (128 reviews)</span>
      </div>
    </div>
  );
}
