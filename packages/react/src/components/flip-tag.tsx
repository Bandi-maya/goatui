"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface FlipTagProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  /** Main front text, e.g. a version. */
  front: string;
  /** Small front meta, e.g. a channel. */
  frontMeta?: string;
  /** Main back text. */
  back: string;
  /** Small back meta. */
  backMeta?: string;
}

/** Tag that flips to details on hover, focus or tap. */
export const FlipTag = React.forwardRef<HTMLDivElement, FlipTagProps>(
  ({ front, frontMeta, back, backMeta, className, ...props }, ref) => {
    const [flip, setFlip] = React.useState(false);
    return (
      <div ref={ref} className={cn("inline-block", className)} {...props}>
        <button
          type="button"
          aria-pressed={flip}
          aria-label={`${front}, press to show details`}
          className="block appearance-none rounded-full border-0 bg-transparent p-0 outline-none [perspective:400px] focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setFlip((v) => !v)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setFlip(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setFlip(false)}
          onFocus={() => setFlip(true)}
          onBlur={() => setFlip(false)}
        >
          <motion.span className="relative grid [transform-style:preserve-3d]" animate={{ rotateX: flip ? 180 : 0 }} transition={springSoft}>
            <span className="col-start-1 row-start-1 flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 [backface-visibility:hidden]">
              <i aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              <b className="text-xs font-bold tabular-nums text-foreground">{front}</b>
              {frontMeta && <em className="text-[10px] not-italic text-muted-foreground">{frontMeta}</em>}
            </span>
            <span className="col-start-1 row-start-1 flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1.5 [backface-visibility:hidden] [transform:rotateX(180deg)]">
              <span className="text-xs font-semibold tabular-nums text-foreground">{back}</span>
              {backMeta && <em className="text-[10px] not-italic tabular-nums text-muted-foreground">{backMeta}</em>}
            </span>
          </motion.span>
        </button>
      </div>
    );
  }
);
FlipTag.displayName = "FlipTag";
