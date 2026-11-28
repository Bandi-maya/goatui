import * as React from "react"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { PlayIcon } from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface SkeletonMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  aspect?: "video" | "square" | "wide";
  shimmer?: boolean;
  captionLines?: number;
}

const ASPECTS = {
  video: "aspect-[16/9]",
  square: "aspect-square",
  wide: "aspect-[21/9]",
} as const;

// Video/player placeholder: the media frame keeps its real aspect ratio so
// the page holds its shape, with a ghost play control centred and a progress
// hairline + caption rows below, exactly where the real chrome will sit.
const SkeletonMedia = React.forwardRef<HTMLDivElement, SkeletonMediaProps>((
  { className, aspect = "video", shimmer = true, captionLines = 2, ...props },
  ref
) => {
  return (
    <div
      ref={ref}
      aria-busy="true"
      aria-label="Loading media"
      className={clsx("w-full", className)}
      {...props}
    >
      <div
        className={clsx(
          "relative flex w-full items-center justify-center overflow-hidden rounded-md bg-[hsl(var(--muted))]",
          ASPECTS[aspect]
        )}
      >
        {shimmer && (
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
        )}
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[hsl(var(--foreground))/0.10] text-[hsl(var(--foreground))/0.35] sm:h-12 sm:w-12">
          <HugeiconsIcon icon={PlayIcon} size={20} strokeWidth={0} className="fill-current ml-0.5" />
        </span>
        <span className="absolute inset-x-3 bottom-2.5 h-1 rounded-full bg-[hsl(var(--foreground))/0.10] sm:inset-x-4">
          <span className="block h-full w-1/3 rounded-full bg-[hsl(var(--foreground))/0.18]" />
        </span>
      </div>
      {captionLines > 0 && (
        <div className="mt-3 flex flex-col gap-2">
          {Array.from({ length: captionLines }).map((_, i) => (
            <div
              key={i}
              className="relative h-3 overflow-hidden rounded-md bg-[hsl(var(--muted))]"
              style={{ width: i === captionLines - 1 ? "55%" : "85%" }}
            >
              {shimmer && (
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
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});
SkeletonMedia.displayName = "SkeletonMedia";

export { SkeletonMedia };

export default function SkeletonMediaDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <SkeletonMedia />
      <SkeletonMedia aspect="square" captionLines={1} />
    </div>
  );
}
