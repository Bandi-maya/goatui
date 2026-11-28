import * as React from "react"
import { motion, AnimatePresence, PanInfo } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  Alert02Icon,
  InformationCircleIcon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export type ToastVariant = "success" | "error" | "warning" | "info" | "loading";

export interface StackToast {
  id: string | number;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number; // ms, 0 = sticky
  action?: { label: string; onClick: () => void };
}

export interface ToastStackProps {
  toasts: StackToast[];
  onDismiss: (id: StackToast["id"]) => void;
  position?: "bottom-right" | "bottom-center" | "top-right";
}

const ACCENT: Record<ToastVariant, string> = {
  success: "hsl(var(--success, 142 71% 45%))",
  error: "hsl(var(--destructive, 0 84% 60%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  info: "hsl(var(--primary, 217 91% 60%))",
  loading: "hsl(var(--primary, 217 91% 60%))",
};

const ICONS: Partial<Record<ToastVariant, any>> = {
  success: CheckmarkCircle02Icon,
  error: CancelCircleIcon,
  warning: Alert02Icon,
  info: InformationCircleIcon,
};

const MAX_VISIBLE = 3;

function ToastCard({
  toast,
  index,
  expanded,
  paused,
  onDismiss,
}: {
  toast: StackToast;
  index: number; // 0 = front (newest)
  expanded: boolean;
  paused: boolean;
  onDismiss: () => void;
}) {
  const variant = toast.variant || "info";
  const accent = ACCENT[variant];
  const duration = toast.duration ?? 4000;
  const remaining = React.useRef(duration);
  const endAt = React.useRef(0);

  // Self-timing with pause: on pause we bank the remaining time, on resume we
  // re-arm with what is left.
  React.useEffect(() => {
    if (duration <= 0) return;
    if (paused) {
      remaining.current = Math.max(0, endAt.current - Date.now());
      return;
    }
    endAt.current = Date.now() + remaining.current;
    const t = setTimeout(onDismiss, remaining.current);
    return () => clearTimeout(t);
  }, [paused, duration, onDismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{
        opacity: index < MAX_VISIBLE ? 1 : 0,
        y: expanded ? 0 : index * -10,
        scale: expanded ? 1 : 1 - index * 0.05,
      }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15, ease: "easeIn" } }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={(_: any, info: PanInfo) => {
        if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) onDismiss();
      }}
      whileDrag={{ scale: 0.98 }}
      className="pointer-events-auto w-full cursor-grab active:cursor-grabbing"
      style={{ zIndex: 50 - index }}
      role="status"
    >
      <div className="flex w-full items-start gap-2.5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 shadow-[0_8px_24px_hsl(var(--foreground)/0.10)] sm:gap-3 sm:p-3.5">
        <span
          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
          style={{ color: accent, backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)` }}
        >
          {variant === "loading" ? (
            <span
              aria-hidden
              className="h-3.5 w-3.5 animate-spin rounded-full"
              style={{
                border: `2px solid color-mix(in srgb, ${accent} 25%, transparent)`,
                borderTopColor: accent,
              }}
            />
          ) : (
            <HugeiconsIcon icon={ICONS[variant]} size={16} strokeWidth={2} />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold leading-snug text-[hsl(var(--card-foreground))]">
            {toast.title}
          </p>
          {toast.description && (
            <p className="mt-0.5 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              {toast.description}
            </p>
          )}
          {toast.action && (
            <button
              onClick={toast.action.onClick}
              className="mt-1.5 text-xs font-semibold underline underline-offset-2"
              style={{ color: accent }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
        <button
          aria-label="Dismiss"
          onClick={onDismiss}
          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2.5} />
        </button>
      </div>
    </motion.div>
  );
}

// A physics-first toast stack: newest in front, older ones tuck behind with
// scale and lift; hovering expands the pile into a list and pauses every
// timer; a sideways flick dismisses.
export function ToastStack({ toasts, onDismiss, position = "bottom-right" }: ToastStackProps) {
  const [expanded, setExpanded] = React.useState(false);
  const ordered = [...toasts].reverse(); // newest first

  const pos =
    position === "bottom-center"
      ? "bottom-4 left-1/2 -translate-x-1/2 items-center"
      : position === "top-right"
        ? "top-4 right-4 items-end"
        : "bottom-4 right-4 items-end";

  return (
    <div
      className={clsx(
        "pointer-events-none fixed z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col-reverse gap-2 px-0 sm:w-full",
        pos
      )}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <AnimatePresence mode="popLayout">
        {ordered.map((t, i) => (
          <ToastCard
            key={t.id}
            toast={t}
            index={i}
            expanded={expanded}
            paused={expanded}
            onDismiss={() => onDismiss(t.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function ToastStackDemo() {
  const [toasts, setToasts] = React.useState<StackToast[]>([
    { id: 1, title: "Draft saved", description: "Your changes are safe.", variant: "success" },
    { id: 2, title: "Sync paused", description: "We will retry in the background.", variant: "warning" },
  ]);
  const next = React.useRef(3);
  const dismiss = React.useCallback((id: StackToast["id"]) => {
    setToasts((ts) => ts.filter((t) => t.id !== id));
  }, []);
  const push = (variant: ToastVariant, title: string, description?: string, duration?: number) => {
    setToasts((ts) => [...ts, { id: next.current++, title, description, variant, duration }]);
  };

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:gap-3">
      <button
        onClick={() => push("success", "Payment received", "Invoice #2041 is settled.")}
        className="rounded-full bg-[hsl(var(--primary))] px-3.5 py-2 text-xs font-semibold text-[hsl(var(--primary-foreground))] transition-transform active:scale-95 sm:px-4"
      >
        Success toast
      </button>
      <button
        onClick={() => push("error", "Upload failed", "The file exceeds 25 MB.")}
        className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3.5 py-2 text-xs font-semibold text-[hsl(var(--foreground))] transition-transform active:scale-95 sm:px-4"
      >
        Error toast
      </button>
      <button
        onClick={() => push("loading", "Exporting report", "This can take a moment.", 9000)}
        className="rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3.5 py-2 text-xs font-semibold text-[hsl(var(--foreground))] transition-transform active:scale-95 sm:px-4"
      >
        Loading toast
      </button>
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
