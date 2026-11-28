import * as React from "react"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  Comment01Icon,
  GitBranchIcon,
  UserIcon,
} from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface TimelineItem {
  id: string | number;
  icon?: any; // Hugeicons icon
  title: string;
  description?: string;
  time: string;
  accent?: "default" | "success" | "warning" | "error";
}

export interface TimelineFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: TimelineItem[];
}

const ACCENTS: Record<string, string> = {
  default: "hsl(var(--primary))",
  success: "hsl(var(--success, 142 71% 45%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  error: "hsl(var(--destructive, 0 84% 60%))",
};

// Vertical activity timeline: icon nodes on a connecting rail, newest first.
// Items stagger in on mount; the rail draws down behind them. Long text wraps
// naturally at any width, and the rail/icon column stays a fixed 28px so
// nothing stretches.
const TimelineFeed = React.forwardRef<HTMLDivElement, TimelineFeedProps>((
  { className, items = [], ...props },
  ref
) => {
  return (
    <div ref={ref} className={clsx("relative w-full", className)} {...props}>
      <motion.span
        aria-hidden
        className="absolute bottom-2 left-[13px] top-2 w-px bg-[hsl(var(--border))] sm:left-[15px]"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        style={{ transformOrigin: "top" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <ol className="flex flex-col gap-4 sm:gap-5">
        {items.map((item, i) => {
          const accent = ACCENTS[item.accent || "default"];
          return (
            <motion.li
              key={item.id}
              className="relative flex gap-3 pl-0 sm:gap-3.5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 30, delay: 0.12 + i * 0.08 }}
            >
              <span
                className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] sm:h-8 sm:w-8"
                style={{ color: accent }}
              >
                <HugeiconsIcon icon={item.icon || UserIcon} size={14} strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <p className="text-[13px] font-semibold leading-snug text-[hsl(var(--foreground))] sm:text-sm">
                    {item.title}
                  </p>
                  <time className="shrink-0 text-[11px] tabular-nums text-[hsl(var(--muted-foreground))] sm:text-xs">
                    {item.time}
                  </time>
                </div>
                {item.description && (
                  <p className="mt-0.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-[13px]">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
});
TimelineFeed.displayName = "TimelineFeed";

export { TimelineFeed };

export default function TimelineFeedDemo() {
  const items: TimelineItem[] = [
    { id: 1, icon: CheckmarkCircle02Icon, title: "Deploy succeeded", description: "goat-ui v0.9.2 is live on production.", time: "2m ago", accent: "success" },
    { id: 2, icon: Comment01Icon, title: "Maya reviewed #482", description: "Left 3 comments on the registry generator.", time: "26m ago" },
    { id: 3, icon: GitBranchIcon, title: "Branch merged", description: "feat/toast-stack merged into main.", time: "1h ago" },
    { id: 4, icon: UserIcon, title: "New teammate", description: "Arjun joined the design workspace.", time: "3h ago", accent: "warning" },
  ];
  return (
    <div className="w-full max-w-xl">
      <TimelineFeed items={items} />
    </div>
  );
}
