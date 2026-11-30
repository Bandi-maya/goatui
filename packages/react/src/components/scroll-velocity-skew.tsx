"use client";
import * as React from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollVelocitySkewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  /** Maximum skew in degrees at high scroll speed. */
  maxSkew?: number;
}

/** Content leans in the scroll direction while the page is scrolling fast. Off under reduced motion. */
const ScrollVelocitySkew = React.forwardRef<HTMLDivElement, ScrollVelocitySkewProps>(({ maxSkew = 8, className, children, ...props }, ref) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const skewY = useTransform(velocity, [-3000, 0, 3000], [-maxSkew, 0, maxSkew], { clamp: true });
  return (
    <motion.div ref={ref} className={cn("will-change-transform", className)} style={reduce ? undefined : { skewY }} {...props}>
      {children}
    </motion.div>
  );
});
ScrollVelocitySkew.displayName = "ScrollVelocitySkew";
export { ScrollVelocitySkew };
