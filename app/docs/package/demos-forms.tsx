"use client";

import * as React from "react";
import type { ReactElement } from "react";
import { AsyncValidationIndicator, AutosaveStatus, CharacterCounter, FieldErrorSummary, FormWizard, PasswordStrengthMeter, ResendTimer, useAsyncValidation, useFormState, useInputMask, useLeaveGuard, useUndoRedo, useDebounce } from "@goatui/react";

const Frame = ({ children }: { children: React.ReactNode }) => <div className="max-w-md space-y-3 rounded-xl border border-border bg-background p-5 text-sm">{children}</div>;
const btn = "inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 font-medium";
const input = "min-h-11 w-full rounded-lg border border-border bg-background px-3";

function FormState() {
  const form = useFormState({ initialValues: { email: "", agree: false }, validate: (v) => ({ email: v.email.includes("@") ? undefined : "Enter an email", agree: v.agree ? undefined : "Accept the terms" }), onSubmit: async () => { await new Promise((r) => setTimeout(r, 400)); } });
  return (
    <Frame>
      <form onSubmit={form.handleSubmit} noValidate className="space-y-3">
        <FieldErrorSummary errors={form.visibleErrors as Record<string, string | undefined>} labels={{ email: "Email", agree: "Terms" }} />
        <label className="block">Email<input id="email" type="email" className={input} {...(form.getFieldProps("email") as React.InputHTMLAttributes<HTMLInputElement>)} /></label>
        <label className="flex min-h-11 items-center gap-2"><input id="agree" type="checkbox" className="size-5" {...(form.getFieldProps("agree") as React.InputHTMLAttributes<HTMLInputElement>)} />I accept the terms</label>
        <button type="submit" className={btn} disabled={form.isSubmitting}>{form.isSubmitting ? "Sending..." : "Submit"}</button>
        <p className="text-xs text-muted-foreground">{form.dirty ? "Unsaved changes" : "No changes"}</p>
      </form>
    </Frame>
  );
}
function Mask() {
  const phone = useInputMask("(###) ###-####");
  return <Frame><label className="block">Phone<input className={input} {...phone.inputProps} /></label><p className="text-xs text-muted-foreground">Digits: {phone.raw || "-"}. {phone.complete ? "Complete" : "Keep typing"}</p></Frame>;
}
function Leave() {
  const [text, setText] = React.useState("");
  const { guard } = useLeaveGuard(text.length > 0);
  return <Frame><label className="block">Draft<input className={input} value={text} onChange={(e) => setText(e.target.value)} /></label><button type="button" className={btn} onClick={() => guard(() => setText(""))}>Discard draft</button></Frame>;
}
function Undo() {
  const { state, set, undo, redo, canUndo, canRedo } = useUndoRedo("");
  return (
    <Frame>
      <label className="block">Text<input className={input} value={state} onChange={(e) => set(e.target.value)} /></label>
      <div className="flex gap-2"><button type="button" className={btn} onClick={undo} disabled={!canUndo}>Undo</button><button type="button" className={btn} onClick={redo} disabled={!canRedo}>Redo</button></div>
    </Frame>
  );
}
const TAKEN = ["goat", "admin", "root"];
function Async() {
  const [name, setName] = React.useState("");
  const { status, message } = useAsyncValidation(name, async (v) => { await new Promise((r) => setTimeout(r, 500)); return TAKEN.includes(v.toLowerCase()) ? "That name is taken" : undefined; });
  return <Frame><label className="block">Username (try goat)<input className={input} value={name} onChange={(e) => setName(e.target.value)} /></label><AsyncValidationIndicator status={status} message={message} /></Frame>;
}
function Strength() {
  const [pw, setPw] = React.useState("");
  return <Frame><label className="block">Password<input type="password" className={input} value={pw} onChange={(e) => setPw(e.target.value)} /></label><PasswordStrengthMeter password={pw} showRules /></Frame>;
}
function Counter() {
  const [t, setT] = React.useState("");
  return <Frame><label className="block">Bio<textarea className={`${input} py-2`} rows={3} value={t} onChange={(e) => setT(e.target.value)} /></label><CharacterCounter value={t} max={60} /></Frame>;
}
function Autosave() {
  const [text, setText] = React.useState("");
  const settled = useDebounce(text, 800);
  const [state, setState] = React.useState<"idle" | "saving" | "saved" | "error">("idle");
  const [at, setAt] = React.useState<number>();
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    setState("saving");
    const id = setTimeout(() => { setState("saved"); setAt(Date.now()); }, 600);
    return () => clearTimeout(id);
  }, [settled]);
  return <Frame><label className="block">Notes<textarea className={`${input} py-2`} rows={3} value={text} onChange={(e) => { setText(e.target.value); }} /></label><AutosaveStatus status={state} savedAt={at} /></Frame>;
}
function Wizard() {
  const [name, setName] = React.useState("");
  const [done, setDone] = React.useState(false);
  if (done) return <Frame><p>All done.</p></Frame>;
  return (
    <Frame>
      <FormWizard
        onComplete={() => setDone(true)}
        steps={[
          { id: "account", label: "Account", validate: () => name.trim().length > 0, content: <label className="block">Name (required)<input className={input} value={name} onChange={(e) => setName(e.target.value)} /></label> },
          { id: "plan", label: "Plan", content: <p>Pick a plan here.</p> },
          { id: "confirm", label: "Confirm", content: <p>Ready, {name || "friend"}?</p> },
        ]}
      />
    </Frame>
  );
}

export const FORM_HELPER_DEMOS: Record<string, () => ReactElement> = {
  "use-form-state": () => <FormState />,
  "use-input-mask": () => <Mask />,
  "use-leave-guard": () => <Leave />,
  "use-undo-redo": () => <Undo />,
  "use-async-validation": () => <Async />,
  "field-error-summary": () => <Frame><FieldErrorSummary errors={{ email: "Enter an email", name: "Required" }} labels={{ email: "Email", name: "Name" }} /></Frame>,
  "password-strength-meter": () => <Strength />,
  "character-counter": () => <Counter />,
  "resend-timer": () => <Frame><p>We sent a code to your phone.</p><ResendTimer seconds={20} onResend={async () => { await new Promise((r) => setTimeout(r, 300)); }} /></Frame>,
  "async-validation-indicator": () => <Frame><div className="space-y-1"><AsyncValidationIndicator status="validating" /><br /><AsyncValidationIndicator status="valid" /><br /><AsyncValidationIndicator status="invalid" message="That name is taken" /></div></Frame>,
  "autosave-status": () => <Autosave />,
  "form-wizard": () => <Wizard />,
};
