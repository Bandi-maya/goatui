"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export interface StarBurstProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Change this to fire a burst, for example a counter. */
  trigger: number;
  /** Stars earned, shown in the centre. */
  stars?: number;
  /** Message read out when it fires. */
  label?: string;
}

const Star = ({ className }: { className?: string }) => <svg viewBox="0 0 20 20" aria-hidden className={className} fill="currentColor"><path d="M10 1.5l2.5 5.3 5.8.8-4.2 4.1 1 5.8L10 14.7l-5.1 2.8 1-5.8L1.7 7.6l5.8-.8z" /></svg>;

/** A reward burst. Stars fly out from the centre when trigger changes, then fade. With reduced motion it only shows the centre star and the message. */
const StarBurst = React.forwardRef<HTMLDivElement, StarBurstProps>(({ trigger, stars = 1, label = "Star earned!", className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => { if (!trigger) return; setShown(true); const t = setTimeout(() => setShown(false), 1100); return () => clearTimeout(t); }, [trigger]);
  return (
    <div ref={ref} className={cn("relative flex h-40 w-40 items-center justify-center", className)} {...props}>
      <span aria-hidden className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-foreground bg-card text-foreground"><Star className="h-10 w-10" /><span className="absolute text-sm font-semibold tabular-nums text-background">{stars}</span></span>
      <AnimatePresence>{shown && !reduce && Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <motion.span key={trigger + "-" + i} aria-hidden className="absolute text-primary" initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }} animate={{ x: Math.cos(a) * 64, y: Math.sin(a) * 64, opacity: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}><Star className="h-5 w-5" /></motion.span>; })}</AnimatePresence>
      <span role="status" className="sr-only">{shown ? label : ""}</span>
    </div>
  );
});
StarBurst.displayName = "StarBurst";

export { StarBurst };
