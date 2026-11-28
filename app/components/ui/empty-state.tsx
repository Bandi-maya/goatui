import * as React from "react"
import { motion } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: any; // Hugeicons icon
  title?: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
}

// Empty state for blank lists, search misses and first-run screens. Icon in a
// soft disc, one clear title, one helpful line, at most two actions (primary
// filled, secondary ghost) so the next step is obvious. Centered in its
// container and capped at reading width; enters with a gentle rise.
const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>((
  {
    className,
    icon = Search01Icon,
    title = "Nothing here yet",
    description,
    action,
    secondaryAction,
    ...props
  },
  ref
) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className={clsx(
        "flex w-full flex-col items-center justify-center px-6 py-10 text-center sm:py-14",
        className
      )}
      {...(props as any)}
    >
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] sm:mb-5 sm:h-14 sm:w-14">
        <HugeiconsIcon icon={icon} size={22} strokeWidth={1.5} />
      </span>
      <h3 className="text-sm font-semibold text-[hsl(var(--foreground))] sm:text-base">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[hsl(var(--muted-foreground))] sm:max-w-sm sm:text-sm">
          {description}
        </p>
      )}
      {(action || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5">
          {action && (
            <button
              onClick={action.onClick}
              className="rounded-full bg-[hsl(var(--primary))] px-4 py-2 text-xs font-semibold text-[hsl(var(--primary-foreground))] transition-transform active:scale-95 sm:text-sm"
            >
              {action.label}
            </button>
          )}
          {secondaryAction && (
            <button
              onClick={secondaryAction.onClick}
              className="rounded-full px-4 py-2 text-xs font-semibold text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--muted))] sm:text-sm"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
});
EmptyState.displayName = "EmptyState";

export { EmptyState };

export default function EmptyStateDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="rounded-md border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <EmptyState
          title="No results for &quot;orbit loader&quot;"
          description="Try a different keyword or check the spelling. Components show up here as you search."
          action={{ label: "Clear search", onClick: () => {} }}
        />
      </div>
      <div className="rounded-md border border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <EmptyState
          title="Your project list is empty"
          description="Create your first project to start tracking work with your team."
          action={{ label: "New project", onClick: () => {} }}
          secondaryAction={{ label: "Import existing", onClick: () => {} }}
        />
      </div>
    </div>
  );
}
