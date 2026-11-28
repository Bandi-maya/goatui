import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  Alert02Icon,
  InformationCircleIcon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export type CalloutVariant = "info" | "success" | "warning" | "error";

export interface AlertCalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  title?: string;
  icon?: boolean;
  onDismiss?: () => void;
}

const ACCENT: Record<CalloutVariant, string> = {
  info: "hsl(var(--primary, 217 91% 60%))",
  success: "hsl(var(--success, 142 71% 45%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  error: "hsl(var(--destructive, 0 84% 60%))",
};

const ICONS: Record<CalloutVariant, any> = {
  info: InformationCircleIcon,
  success: CheckmarkCircle02Icon,
  warning: Alert02Icon,
  error: CancelCircleIcon,
};

// In-content callout (docs, forms, settings pages): a thick accent rail and
// a softly tinted body, quieter than a banner, more present than a note.
// The tint is color-mix from the status accent, so it tracks any theme.
const AlertCallout = React.forwardRef<HTMLDivElement, AlertCalloutProps>((
  { className, variant = "info", title, icon = true, onDismiss, children, ...props },
  ref
) => {
  const accent = ACCENT[variant];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeIn" } }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      role="note"
      className={clsx("relative w-full overflow-hidden rounded-lg", className)}
      style={{ backgroundColor: `color-mix(in srgb, ${accent} 7%, hsl(var(--card)))` }}
      {...(props as any)}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: accent }} />
      <div className="flex items-start gap-2.5 py-2.5 pl-4 pr-3 sm:gap-3 sm:py-3 sm:pl-5">
        {icon && (
          <span className="mt-px shrink-0" style={{ color: accent }}>
            <HugeiconsIcon icon={ICONS[variant]} size={17} strokeWidth={2} />
          </span>
        )}
        <div className="min-w-0 flex-1">
          {title && (
            <p className="text-[13px] font-semibold leading-snug" style={{ color: accent }}>
              {title}
            </p>
          )}
          {children && (
            <div className="mt-0.5 text-xs leading-relaxed text-[hsl(var(--foreground))/0.85]">{children}</div>
          )}
        </div>
        {onDismiss && (
          <button
            aria-label="Dismiss"
            onClick={onDismiss}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.5} />
          </button>
        )}
      </div>
    </motion.div>
  );
});
AlertCallout.displayName = "AlertCallout";

export { AlertCallout };

export default function AlertCalloutDemo() {
  const [tips, setTips] = React.useState(true);
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <AlertCallout variant="info" title="Pro tip">
        Hold Shift to select a range of rows at once.
      </AlertCallout>
      <AnimatePresence>
        {tips && (
          <AlertCallout variant="warning" title="Unsaved changes" onDismiss={() => setTips(false)}>
            Leaving this page discards the current draft.
          </AlertCallout>
        )}
      </AnimatePresence>
      <AlertCallout variant="error" title="Import failed">
        Row 18 has an invalid date format. Fix it and re-upload.
      </AlertCallout>
    </div>
  );
}
