import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  Alert02Icon,
  Megaphone01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export type AlertBannerVariant = "info" | "success" | "warning" | "error";

export interface AlertBannerProps extends React.HTMLAttributes<any> {
  variant?: AlertBannerVariant;
  title?: string;
  slim?: boolean; // single-line strip: tighter padding, small icon
  action?: { label: string; onClick: () => void };
  onDismiss?: () => void;
}

const ACCENT: Record<AlertBannerVariant, string> = {
  info: "hsl(var(--primary, 217 91% 60%))",
  success: "hsl(var(--success, 142 71% 45%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  error: "hsl(var(--destructive, 0 84% 60%))",
};

const ICONS: Record<AlertBannerVariant, any> = {
  info: Megaphone01Icon,
  success: CheckmarkCircle02Icon,
  warning: Alert02Icon,
  error: CancelCircleIcon,
};

// Full-width banner for page-level messages. A 3px accent rail on the left
// carries the status colour; the icon sits in a tinted disc. Content wraps
// under the icon at phone width instead of squeezing.
const AlertBanner = React.forwardRef<HTMLDivElement, AlertBannerProps>((
  { className, variant = "info", title, slim = false, action, onDismiss, children, ...props },
  ref
) => {
  const accent = ACCENT[variant];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      role="alert"
      className={clsx(
        "relative w-full overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]",
        className
      )}
      {...(props as any)}
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-[3px]" style={{ backgroundColor: accent }} />
      <div className={clsx(
        "flex flex-wrap items-center gap-x-3 gap-y-2",
        slim ? "py-1.5 pl-3.5 pr-2.5 sm:py-1.5 sm:pl-4 sm:pr-3" : "py-2.5 pl-4 pr-3 sm:py-3 sm:pl-5 sm:pr-3.5"
      )}>
        <span
          className={clsx(
            "flex shrink-0 items-center justify-center rounded-full",
            slim ? "h-5 w-5 sm:h-5 sm:w-5" : "h-7 w-7 sm:h-8 sm:w-8"
          )}
          style={{ color: accent, backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)` }}
        >
          <HugeiconsIcon icon={ICONS[variant]} size={slim ? 11 : 16} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1 basis-40">
          {title && (
            <p className="text-[13px] font-semibold leading-snug text-[hsl(var(--card-foreground))]">{title}</p>
          )}
          {children && (
            <div className="mt-0.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{children}</div>
          )}
        </div>
        {(action || onDismiss) && (
          <div className="ml-auto flex items-center gap-2">
            {action && (
              <button
                onClick={action.onClick}
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-[hsl(var(--primary-foreground))] transition-transform active:scale-95"
                style={{ backgroundColor: accent }}
              >
                {action.label}
              </button>
            )}
            {onDismiss && (
              <button
                aria-label="Dismiss"
                onClick={onDismiss}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={2.5} />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
});
AlertBanner.displayName = "AlertBanner";

export { AlertBanner };

export default function AlertBannerDemo() {
  const [show, setShow] = React.useState(true);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <AnimatePresence>
        {show && (
          <AlertBanner
            variant="info"
            title="Scheduled maintenance"
            action={{ label: "View status", onClick: () => {} }}
            onDismiss={() => setShow(false)}
          >
            Sunday 02:00-03:00 UTC. Read-only mode during the window.
          </AlertBanner>
        )}
      </AnimatePresence>
      <AlertBanner variant="success" title="Backup completed">
        All 1,204 records verified 2 minutes ago.
      </AlertBanner>
      <AlertBanner variant="warning" title="Storage almost full" action={{ label: "Upgrade", onClick: () => {} }}>
        9.1 GB of 10 GB used.
      </AlertBanner>
      <AlertBanner
        slim
        variant="error"
        title="Connection lost. Retrying..."
        onDismiss={() => {}}
      />
    </div>
  );
}
