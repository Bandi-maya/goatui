import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons"

const clsx = (...classes: any[]) => classes.filter(Boolean).join(" ");

export interface WizardStep {
  title: string;
  content: React.ReactNode;
}

export interface StepperWizardProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: WizardStep[];
  initialStep?: number;
  onFinish?: () => void;
}

// Multi-step wizard: compact numbered header, sliding content panels, and
// Back/Continue chevron buttons. Panels crossfade+slide in the direction of
// travel so the motion matches where you are going. Content keeps its
// natural width and wraps at phone size.
const StepperWizard = React.forwardRef<HTMLDivElement, StepperWizardProps>((
  { className, steps = [], initialStep = 0, onFinish, ...props },
  ref
) => {
  const n = steps.length;
  const [step, setStep] = React.useState(Math.min(n - 1, Math.max(0, initialStep)));
  const [dir, setDir] = React.useState(1);
  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(Math.min(n - 1, Math.max(0, next)));
  };
  if (n === 0) return null;
  const last = step === n - 1;

  return (
    <div
      ref={ref}
      className={clsx(
        "w-full overflow-hidden rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))]",
        className
      )}
      {...props}
    >
      {/* header */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-[hsl(var(--border))] px-3.5 py-3 sm:px-5">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="h-px w-3 bg-[hsl(var(--border))] sm:w-5" />}
            <button
              onClick={() => i <= step && go(i)}
              className={clsx(
                "flex items-center gap-1.5 text-xs font-medium sm:text-[13px]",
                i === step
                  ? "text-[hsl(var(--foreground))]"
                  : i < step
                    ? "cursor-pointer text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                    : "cursor-default text-[hsl(var(--muted-foreground))/0.6]"
              )}
            >
              <span
                className={clsx(
                  "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold sm:h-5.5 sm:w-5.5",
                  i <= step
                    ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                    : "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]"
                )}
              >
                {i + 1}
              </span>
              <span className={clsx(i === step ? "font-semibold" : "", "hidden min-[420px]:inline")}>{s.title}</span>
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* panel */}
      <div className="relative min-h-[120px] px-3.5 py-4 sm:px-5 sm:py-5">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: 24 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 * dir, transition: { duration: 0.12, ease: "easeIn" } }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            {steps[step].content}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* footer */}
      <div className="flex items-center justify-between gap-2 border-t border-[hsl(var(--border))] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <button
          onClick={() => go(step - 1)}
          disabled={step === 0}
          className="inline-flex items-center gap-1 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-1.5 text-xs font-semibold text-[hsl(var(--foreground))] transition-all active:scale-95 disabled:opacity-40 disabled:active:scale-100"
        >
          <HugeiconsIcon icon={ChevronLeftIcon} size={14} strokeWidth={2.5} />
          Back
        </button>
        <span className="text-[11px] tabular-nums text-[hsl(var(--muted-foreground))]">
          {step + 1} / {n}
        </span>
        <button
          onClick={() => (last ? onFinish?.() : go(step + 1))}
          className="inline-flex items-center gap-1 rounded-full bg-[hsl(var(--primary))] px-3.5 py-1.5 text-xs font-semibold text-[hsl(var(--primary-foreground))] transition-transform active:scale-95"
        >
          {last ? "Finish" : "Continue"}
          {!last && <HugeiconsIcon icon={ChevronRightIcon} size={14} strokeWidth={2.5} />}
        </button>
      </div>
    </div>
  );
});
StepperWizard.displayName = "StepperWizard";

export { StepperWizard };

const fieldCls =
  "w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2 text-sm text-[hsl(var(--foreground))] outline-none placeholder:text-[hsl(var(--muted-foreground))]";

export default function StepperWizardDemo() {
  return (
    <div className="w-full max-w-xl">
      <StepperWizard
        onFinish={() => {}}
        steps={[
          {
            title: "Account",
            content: (
              <div className="flex flex-col gap-2.5">
                <input placeholder="Workspace name" className={fieldCls} />
                <input placeholder="you@studio.com" className={fieldCls} />
              </div>
            ),
          },
          {
            title: "Theme",
            content: (
              <div className="flex flex-wrap gap-2">
                {["Goat Light", "Leather Black", "System"].map((t, i) => (
                  <span
                    key={t}
                    className={clsx(
                      "rounded-full border px-3 py-1.5 text-xs font-medium",
                      i === 0
                        ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))/0.08] text-[hsl(var(--primary))]"
                        : "border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]"
                    )}
                  >
                    {t}
                  </span>
                ))}
              </div>
            ),
          },
          {
            title: "Done",
            content: (
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                All set. Your workspace is ready and your first component is one copy-paste away.
              </p>
            ),
          },
        ]}
      />
    </div>
  );
}
