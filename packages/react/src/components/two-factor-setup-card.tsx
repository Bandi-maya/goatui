"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, CopyIcon, ShieldIcon } from "../lib/icons";
import { Button } from "./button";
import { Input } from "./input";

export interface TwoFactorSetupCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onChange"> {
  secret?: string;
  recoveryCodes?: string[];
  onVerify?: (code: string) => void | Promise<void>;
  onDone?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_CODES = ["8f3k-29dm", "p04s-77xa", "m1nv-55qz", "t8wb-31jd"];

const STEPS = ["Scan", "Verify", "Save codes"] as const;

const TwoFactorSetupCard = React.forwardRef<HTMLDivElement, TwoFactorSetupCardProps>(
  ({ secret = "JBSW Y3DP EHPK 3PXP", recoveryCodes = DEFAULT_CODES, onVerify, onDone, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [step, setStep] = React.useState(0);
    const [code, setCode] = React.useState("");
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [copied, setCopied] = React.useState(false);

    const verify = async () => {
      setError(null);
      if (!/^\d{6}$/.test(code)) { setError("Enter the 6-digit code from your app."); return; }
      setBusy(true);
      await onVerify?.(code);
      setBusy(false);
      setStep(2);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-2">
          <ShieldIcon className="h-4.5 w-4.5 text-primary" />
          <p className="font-semibold tracking-tight">Set up two-factor auth</p>
        </div>
        <ol className="mt-3 flex items-center gap-2" aria-label="Setup progress">
          {STEPS.map((label, i) => (
            <li key={label} className="flex items-center gap-2">
              <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold", i < step ? "bg-success text-card" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                {i < step ? <CheckIcon className="h-3 w-3" /> : i + 1}
              </span>
              <span className={cn("text-xs", i === step ? "font-medium" : "text-muted-foreground")}>{label}</span>
              {i < STEPS.length - 1 ? <span className="h-px w-5 bg-border" aria-hidden /> : null}
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduce ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -14 }}
            transition={reduce ? { duration: 0 } : SPRING}
            className="mt-4"
          >
            {step === 0 ? (
              <div className="text-center">
                <div className="mx-auto grid h-32 w-32 grid-cols-8 gap-0.5 rounded-xl border border-border bg-muted/40 p-2" role="img" aria-label="QR code placeholder">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <span key={i} className={cn("rounded-[2px]", (i * 7 + Math.floor(i / 8) * 3) % 5 < 2 ? "bg-foreground/80" : "bg-transparent")} />
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Scan with your authenticator app, or enter the key manually:</p>
                <button
                  type="button"
                  onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}
                  className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 font-mono text-xs font-medium hover:bg-muted/70"
                >
                  {secret}
                  {copied ? <CheckIcon className="h-3 w-3 text-success" /> : <CopyIcon className="h-3 w-3 text-muted-foreground" />}
                </button>
                <Button className="mt-4 w-full" onClick={() => setStep(1)}>Continue</Button>
              </div>
            ) : step === 1 ? (
              <div>
                <label htmlFor="tfa-code" className="text-sm font-medium">Enter the 6-digit code</label>
                <Input
                  id="tfa-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="123456"
                  value={code}
                  hasError={Boolean(error)}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="mt-1.5 text-center font-mono tracking-[0.3em]"
                />
                {error ? <p className="mt-1.5 text-xs text-destructive">{error}</p> : null}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={() => setStep(0)}>Back</Button>
                  <Button loading={busy} onClick={verify}>Verify</Button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-sm text-muted-foreground">Save these recovery codes somewhere safe. Each works once if you lose your device.</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {recoveryCodes.map((c) => (
                    <code key={c} className="rounded-lg bg-muted px-2 py-1.5 text-center font-mono text-xs">{c}</code>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="mt-3 w-full"
                  onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }}
                >
                  {copied ? <><CheckIcon className="mr-1 h-3.5 w-3.5 text-success" /> Copied</> : <><CopyIcon className="mr-1 h-3.5 w-3.5" /> Copy codes</>}
                </Button>
                <Button className="mt-2 w-full" onClick={onDone}>Done</Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
TwoFactorSetupCard.displayName = "TwoFactorSetupCard";

export { TwoFactorSetupCard };
