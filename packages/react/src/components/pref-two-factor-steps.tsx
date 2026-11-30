import * as React from "react";
import { cn } from "../lib/utils";
import { prefIsValidOtp } from "./pref-utils";

export interface PrefTwoFactorStepsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit" | "title"> {
  /** Setup key to type into an authenticator app. */
  secret: string;
  qrSrc?: string;
  onVerify: (code: string) => void;
  /** Host sets this once the code checked out. Moves to the recovery step. */
  verified?: boolean;
  recoveryCodes?: readonly string[];
  /** Verification error text. */
  error?: string;
  onDone?: () => void;
}

/** Three steps: get an app, enter the code, save recovery codes. The host checks the code. Secrets show as text so they can be typed in by hand. */
const PrefTwoFactorSteps = React.forwardRef<HTMLElement, PrefTwoFactorStepsProps>(({ secret, qrSrc, onVerify, verified = false, recoveryCodes = [], error, onDone, className, ...props }, ref) => {
  const uid = React.useId();
  const [started, setStarted] = React.useState(false);
  const [code, setCode] = React.useState("");
  const step = verified ? 3 : started ? 2 : 1;
  const btn = "min-h-9 cursor-pointer rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <section ref={ref} aria-label="Set up two-factor authentication" className={cn("grid max-w-md gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Step {step} of 3</p>
      {step === 1 && (<>
        <h3 className="text-sm font-semibold">Get an authenticator app</h3>
        <p className="text-sm text-muted-foreground">Install an authenticator app on your phone. You will use it to get a 6-digit code each time you sign in.</p>
        <div><button type="button" onClick={() => setStarted(true)} className={btn}>I have an app</button></div>
      </>)}
      {step === 2 && (<form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); if (prefIsValidOtp(code)) onVerify(code); }}>
        <h3 className="text-sm font-semibold">Add this account and enter the code</h3>
        {qrSrc && <img src={qrSrc} alt="QR code for your authenticator app" className="size-36 rounded-md border border-border" />}
        <p className="text-sm text-muted-foreground">Or type this setup key: <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{secret}</code></p>
        <div className="grid gap-1">
          <label htmlFor={`${uid}-c`} className="text-sm font-medium">6-digit code</label>
          <input id={`${uid}-c`} inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} aria-invalid={error ? true : undefined} aria-describedby={error ? `${uid}-e` : undefined}
            className="min-h-9 w-40 rounded-md border border-input bg-background px-2 font-mono text-sm tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          {error && <p id={`${uid}-e`} role="alert" className="text-xs text-destructive">{error}</p>}
        </div>
        <div><button type="submit" disabled={!prefIsValidOtp(code)} className={btn}>Verify</button></div>
      </form>)}
      {step === 3 && (<>
        <h3 className="text-sm font-semibold">Save your recovery codes</h3>
        <p className="text-sm text-muted-foreground">Each code works once if you lose your phone. Store them somewhere safe.</p>
        {recoveryCodes.length > 0 && <ul className="grid grid-cols-2 gap-1 font-mono text-xs">{recoveryCodes.map((c) => <li key={c} className="rounded bg-muted px-2 py-1">{c}</li>)}</ul>}
        {onDone && <div><button type="button" onClick={onDone} className={btn}>I saved them</button></div>}
      </>)}
    </section>
  );
});
PrefTwoFactorSteps.displayName = "PrefTwoFactorSteps";
export { PrefTwoFactorSteps };
