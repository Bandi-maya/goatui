"use client";

import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "../lib/utils";
import { mod } from "./carousel-shared";

const BoltIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className} aria-hidden>
    <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z" />
  </svg>
);

export interface RushMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  /** Words (or short phrases) on the belt. */
  words: readonly string[];
  /** Base belt speed in px per ~frame (60fps units). */
  baseSpeed?: number;
  /** Helper line under the belt; empty string hides it. */
  hint?: string;
}

/** A text marquee whose speed and skew follow page scroll velocity. */
const RushMarquee = React.forwardRef<HTMLElement, RushMarqueeProps>(
  ({ words, baseSpeed = 1.4, hint = "Scroll the page - speed follows you.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const base = useMotionValue(0);
    const { scrollY } = useScroll();
    const vel = useVelocity(scrollY);
    const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
    const factor = useTransform(smooth, [-1200, 0, 1200], [-3.2, 0, 3.2], { clamp: true });
    const [half, setHalf] = React.useState(1200);
    const track = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      const el = track.current;
      if (!el) return;
      const measure = () => setHalf(el.scrollWidth / 2 || 1200);
      measure();
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
      }
    }, [words]);

    const x = useTransform(base, (v) => `${-mod(v, half)}px`);
    const skew = useTransform(smooth, [-1200, 1200], [-4, 4], { clamp: true });

    useAnimationFrame((_, delta) => {
      if (reduce) return;
      base.set(base.get() + (baseSpeed + Math.abs(factor.get()) * 2.2) * (delta / 16.7));
    });

    const content = (key: string, hidden?: boolean) => (
      <div key={key} aria-hidden={hidden} className="flex shrink-0 items-center">
        {words.map((w) => (
          <span
            key={w}
            className="mx-4 flex items-center gap-4 text-3xl font-black tracking-tight text-foreground sm:mx-6 sm:text-5xl"
          >
            {w}
            <BoltIcon size={26} className="text-primary" />
          </span>
        ))}
      </div>
    );

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-4xl select-none", className)}
        role="region"
        aria-roledescription="marquee"
        aria-label={props["aria-label"] ?? "Velocity marquee"}
        {...props}
      >
        <div className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <motion.div ref={track} style={{ x, skewX: skew }} className="flex w-max will-change-transform">
            {content("a")}
            {content("b", true)}
          </motion.div>
        </div>
        {hint ? <p className="text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
RushMarquee.displayName = "RushMarquee";

export { RushMarquee };
