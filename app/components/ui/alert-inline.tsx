import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CancelCircleIcon,
  Alert02Icon,
  CheckmarkCircle02Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export type AlertInlineVariant = "error" | "warning" | "success" | "info";

export interface AlertInlineProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertInlineVariant;
  message?: string;
}

const ACCENT: Record<AlertInlineVariant, string> = {
  error: "hsl(var(--destructive, 0 84% 60%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  success: "hsl(var(--success, 142 71% 45%))",
  info: "hsl(var(--primary, 217 91% 60%))",
};

const ICONS: Record<AlertInlineVariant, any> = {
  error: CancelCircleIcon,
  warning: Alert02Icon,
  success: CheckmarkCircle02Icon,
  info: InformationCircleIcon,
};

// Field-level validation message that sits directly under the input it
// belongs to (NN/g inline-validation pattern). The icon pulses once on mount
// to draw the eye; the text itself never animates so it stays readable.
// Renders nothing when there is no message, so forms can bind it straight to
// their error state.
const AlertInline = React.forwardRef<HTMLDivElement, AlertInlineProps>((
  { className, variant = "error", message, children, ...props },
  ref
) => {
  const text = message ?? (typeof children === "string" ? children : null);
  const accent = ACCENT[variant];

  return (
    <AnimatePresence initial={false}>
      {text && (
        <motion.div
          ref={ref}
          role={variant === "error" ? "alert" : "status"}
          initial={{ opacity: 0, height: 0, marginTop: 0 }}
          animate={{ opacity: 1, height: "auto", marginTop: 6 }}
          exit={{ opacity: 0, height: 0, marginTop: 0, transition: { duration: 0.15, ease: "easeIn" } }}
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className={clsx("overflow-hidden", className)}
          {...(props as any)}
        >
          <div className="flex items-center gap-1.5">
            <motion.span
              initial={{ scale: 0.6 }}
              animate={{ scale: [0.6, 1.15, 1] }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              style={{ color: accent }}
            >
              <HugeiconsIcon icon={ICONS[variant]} size={14} strokeWidth={2} />
            </motion.span>
            <p className="text-xs font-medium leading-snug" style={{ color: accent }}>
              {text}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
AlertInline.displayName = "AlertInline";

export { AlertInline };

const inputCls =
  "w-full rounded-md border bg-[hsl(var(--card))] px-3 py-2 text-sm text-[hsl(var(--foreground))] outline-none placeholder:text-[hsl(var(--muted-foreground))]";

export default function AlertInlineDemo() {
  const [email, setEmail] = React.useState("maya@");
  const emailError = email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? "Enter a complete email, like maya@studio.com"
    : "";
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={clsx(inputCls, emailError ? "border-[hsl(var(--destructive,0_84%_60%))]" : "border-[hsl(var(--border))]")}
        />
        <AlertInline variant="error" message={emailError} />
      </div>
      <div>
        <input defaultValue="goat-ui" placeholder="Username" className={clsx(inputCls, "border-[hsl(var(--border))]")} />
        <AlertInline variant="success" message="goat-ui is available" />
      </div>
      <div>
        <input defaultValue="weak-pw" type="password" className={clsx(inputCls, "border-[hsl(var(--border))]")} />
        <AlertInline variant="warning" message="Add a number to strengthen this password" />
      </div>
    </div>
  );
}
