import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act, renderHook, waitFor } from "@testing-library/react";
import * as React from "react";
import { useFormState } from "../src/hooks/use-form-state";
import { useInputMask } from "../src/hooks/use-input-mask";
import { useLeaveGuard } from "../src/hooks/use-leave-guard";
import { useUndoRedo } from "../src/hooks/use-undo-redo";
import { useAsyncValidation } from "../src/hooks/use-async-validation";
import { FieldErrorSummary } from "../src/components/field-error-summary";
import { PasswordStrengthMeter } from "../src/components/password-strength-meter";
import { CharacterCounter } from "../src/components/character-counter";
import { ResendTimer } from "../src/components/resend-timer";
import { AsyncValidationIndicator } from "../src/components/async-validation-indicator";
import { AutosaveStatus } from "../src/components/autosave-status";
import { FormWizard } from "../src/components/form-wizard";

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

type V = { email: string; agree: boolean };
const validate = (v: V) => ({ email: v.email.includes("@") ? undefined : "Enter an email", agree: v.agree ? undefined : "Accept the terms" });

describe("useFormState", () => {
  it("tracks values, dirty, validity and hides errors until touched or submit", () => {
    const { result } = renderHook(() => useFormState<V>({ initialValues: { email: "", agree: false }, validate }));
    expect(result.current.dirty).toBe(false);
    expect(result.current.isValid).toBe(false);
    expect(result.current.errors.email).toBe("Enter an email");
    expect(result.current.visibleErrors.email).toBeUndefined();
    act(() => result.current.setTouched("email"));
    expect(result.current.visibleErrors.email).toBe("Enter an email");
    expect(result.current.visibleErrors.agree).toBeUndefined();
    act(() => result.current.setValue("email", "a@b.c"));
    expect(result.current.dirty).toBe(true);
    expect(result.current.errors.email).toBeUndefined();
  });
  it("getFieldProps wires inputs and checkboxes with aria", () => {
    const { result } = renderHook(() => useFormState<V>({ initialValues: { email: "", agree: false }, validate }));
    act(() => result.current.getFieldProps("email").onChange({ target: { type: "text", value: "x" } } as any));
    expect(result.current.values.email).toBe("x");
    act(() => result.current.getFieldProps("agree").onChange({ target: { type: "checkbox", checked: true } } as any));
    expect(result.current.values.agree).toBe(true);
    expect(result.current.getFieldProps("agree").checked).toBe(true);
    act(() => result.current.getFieldProps("email").onBlur());
    const p = result.current.getFieldProps("email");
    expect(p["aria-invalid"]).toBe(true);
    expect(p["aria-describedby"]).toBe("email-error");
  });
  it("submit blocks on errors, shows all, then submits valid values and handles throws", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const { result } = renderHook(() => useFormState<V>({ initialValues: { email: "", agree: false }, validate, onSubmit }));
    await act(async () => { await result.current.handleSubmit({ preventDefault() {} }); });
    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current.visibleErrors.agree).toBe("Accept the terms");
    expect(result.current.submitCount).toBe(1);
    act(() => result.current.setValues({ email: "a@b.c", agree: true }));
    await act(async () => { await result.current.handleSubmit(); });
    expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.c", agree: true });
    expect(result.current.isSubmitting).toBe(false);
    onSubmit.mockRejectedValueOnce(new Error("boom"));
    await act(async () => { await result.current.handleSubmit(); });
    expect(result.current.submitError?.message).toBe("boom");
  });
  it("reset goes back, or to a new baseline", () => {
    const { result } = renderHook(() => useFormState<V>({ initialValues: { email: "", agree: false }, validate }));
    act(() => result.current.setValue("email", "z"));
    act(() => result.current.reset());
    expect(result.current.values.email).toBe(""); expect(result.current.dirty).toBe(false);
    act(() => result.current.reset({ email: "n@n.n", agree: true }));
    expect(result.current.dirty).toBe(false); expect(result.current.values.email).toBe("n@n.n");
    act(() => result.current.setValue("email", "q"));
    expect(result.current.dirty).toBe(true);
  });
  it("works without validate", () => {
    const { result } = renderHook(() => useFormState({ initialValues: { a: 1 } }));
    expect(result.current.isValid).toBe(true);
  });
});

describe("useInputMask", () => {
  it("formats typed text, reports raw and complete", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useInputMask("(###) ###-####", { onChange }));
    expect(result.current.inputProps.inputMode).toBe("numeric");
    expect(result.current.inputProps.placeholder).toBe("(000) 000-0000");
    act(() => result.current.inputProps.onChange({ target: { value: "5551234" } } as any));
    expect(result.current.value).toBe("(555) 123-4");
    expect(result.current.raw).toBe("5551234");
    expect(result.current.complete).toBe(false);
    act(() => result.current.setRaw("55512345678999"));
    expect(result.current.value).toBe("(555) 123-4567");
    expect(result.current.complete).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith("5551234567", "(555) 123-4567");
  });
  it("letters mask uses text mode and uppercases; default value is masked", () => {
    const { result } = renderHook(() => useInputMask("AA-##", { defaultValue: "ab12" }));
    expect(result.current.value).toBe("AB-12");
    expect(result.current.inputProps.inputMode).toBe("text");
    expect(result.current.inputProps.maxLength).toBe(5);
  });
});

describe("useLeaveGuard", () => {
  it("blocks unload only while dirty", () => {
    const { rerender } = renderHook(({ d }) => useLeaveGuard(d), { initialProps: { d: false } });
    const clean = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(clean);
    expect(clean.defaultPrevented).toBe(false);
    rerender({ d: true });
    const dirty = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(dirty);
    expect(dirty.defaultPrevented).toBe(true);
    rerender({ d: false });
    const after = new Event("beforeunload", { cancelable: true }); window.dispatchEvent(after);
    expect(after.defaultPrevented).toBe(false);
  });
  it("guard confirms when dirty and runs freely when clean", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    const act1 = vi.fn();
    const { result, rerender } = renderHook(({ d }) => useLeaveGuard(d, "Sure?"), { initialProps: { d: true } });
    result.current.guard(act1); expect(act1).not.toHaveBeenCalled();
    result.current.guard(act1); expect(act1).toHaveBeenCalledTimes(1);
    expect(confirm).toHaveBeenCalledWith("Sure?");
    rerender({ d: false });
    result.current.guard(act1); expect(act1).toHaveBeenCalledTimes(2);
    expect(confirm).toHaveBeenCalledTimes(2);
  });
});

describe("useUndoRedo", () => {
  it("undoes, redoes, clears redo on new set, ignores equal values", () => {
    const { result } = renderHook(() => useUndoRedo(0));
    act(() => result.current.set(1)); act(() => result.current.set(2)); act(() => result.current.set(2));
    expect(result.current.canUndo).toBe(true);
    act(() => result.current.undo()); expect(result.current.state).toBe(1);
    act(() => result.current.undo()); expect(result.current.state).toBe(0);
    expect(result.current.canUndo).toBe(false);
    act(() => result.current.undo()); expect(result.current.state).toBe(0);
    act(() => result.current.redo()); expect(result.current.state).toBe(1);
    expect(result.current.canRedo).toBe(true);
    act(() => result.current.set((n) => n + 10)); expect(result.current.state).toBe(11);
    expect(result.current.canRedo).toBe(false);
    act(() => result.current.redo()); expect(result.current.state).toBe(11);
  });
  it("caps history and resets", () => {
    const { result } = renderHook(() => useUndoRedo(0, 2));
    for (let i = 1; i <= 5; i++) act(() => result.current.set(i));
    act(() => result.current.undo()); act(() => result.current.undo()); act(() => result.current.undo());
    expect(result.current.state).toBe(3);
    act(() => result.current.reset());
    expect(result.current.state).toBe(0); expect(result.current.canUndo).toBe(false);
    act(() => result.current.reset(9)); expect(result.current.state).toBe(9);
  });
});

describe("useAsyncValidation", () => {
  it("debounces, validates and reports messages", async () => {
    vi.useFakeTimers();
    const validator = vi.fn(async (v: string) => (v === "taken" ? "Taken" : undefined));
    const { result, rerender } = renderHook(({ v }) => useAsyncValidation(v, validator, { delay: 200 }), { initialProps: { v: "" } });
    expect(result.current.status).toBe("idle");
    rerender({ v: "ta" }); rerender({ v: "taken" });
    expect(result.current.status).toBe("validating");
    await act(async () => { await vi.advanceTimersByTimeAsync(200); });
    expect(validator).toHaveBeenCalledTimes(1);
    expect(result.current).toEqual({ status: "invalid", message: "Taken" });
    rerender({ v: "free" });
    await act(async () => { await vi.advanceTimersByTimeAsync(200); });
    expect(result.current.status).toBe("valid");
  });
  it("ignores an older slow answer and handles throws", async () => {
    vi.useFakeTimers();
    let release!: (m?: string) => void;
    const validator = vi.fn((v: string) => v === "slow" ? new Promise<string | undefined>((r) => { release = r; }) : Promise.resolve(undefined));
    const { result, rerender } = renderHook(({ v }) => useAsyncValidation(v, validator, { delay: 10 }), { initialProps: { v: "slow" } });
    await act(async () => { await vi.advanceTimersByTimeAsync(10); });
    rerender({ v: "fast" });
    await act(async () => { await vi.advanceTimersByTimeAsync(10); });
    expect(result.current.status).toBe("valid");
    await act(async () => { release("Old error"); });
    expect(result.current.status).toBe("valid");
    const bad = renderHook(() => useAsyncValidation("x", async () => { throw new Error("offline"); }, { delay: 5 }));
    await act(async () => { await vi.advanceTimersByTimeAsync(5); });
    expect(bad.result.current).toEqual({ status: "invalid", message: "offline" });
  });
  it("respects minLength", () => {
    const v = vi.fn();
    const { result } = renderHook(() => useAsyncValidation("ab", v, { minLength: 3 }));
    expect(result.current.status).toBe("idle"); expect(v).not.toHaveBeenCalled();
  });
});

describe("FieldErrorSummary", () => {
  it("lists errors with labels, skips empty, and focuses the field on click", () => {
    render(<><FieldErrorSummary errors={{ email: "Enter an email", name: undefined, pw: "Too short" }} labels={{ email: "Email" }} /><input id="email" aria-label="e" /></>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    const link = screen.getByRole("link", { name: "Email: Enter an email" });
    expect(link).toHaveAttribute("href", "#email");
    expect(link.className).toContain("min-h-11");
    fireEvent.click(link);
    expect(document.activeElement).toBe(document.getElementById("email"));
    expect(screen.getByRole("link", { name: "pw: Too short" })).toBeInTheDocument();
  });
  it("renders nothing when empty and can take focus", () => {
    const { container, rerender } = render(<FieldErrorSummary errors={{ a: "" }} />);
    expect(container.firstChild).toBeNull();
    rerender(<FieldErrorSummary errors={{ a: "Bad" }} focusOnMount />);
    expect(document.activeElement).toBe(screen.getByRole("alert"));
  });
});

describe("PasswordStrengthMeter", () => {
  it("is empty for no password, and exposes meter value and word", () => {
    const { container, rerender } = render(<PasswordStrengthMeter password="" />);
    expect(container.firstChild).toBeNull();
    rerender(<PasswordStrengthMeter password="abc" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "1");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "Weak");
    rerender(<PasswordStrengthMeter password="Tr0ub4dor&3-long" />);
    expect(Number(screen.getByRole("meter").getAttribute("aria-valuenow"))).toBeGreaterThanOrEqual(3);
  });
  it("shows rules with met state spoken", () => {
    render(<PasswordStrengthMeter password="Abcdefg1" showRules />);
    expect(screen.getByText(/At least 8 characters/).parentElement).toHaveTextContent("met");
    const symbol = screen.getByText(/A symbol/).closest("li")!;
    expect(symbol).toHaveTextContent("not met");
  });
});

describe("CharacterCounter", () => {
  it("counts by visible characters and changes tone near and over the limit", () => {
    const { container, rerender } = render(<CharacterCounter value="hello" max={10} />);
    expect(container.querySelector("[aria-hidden=true]")).toHaveTextContent("5 / 10");
    expect(container.querySelector("p")!.className).toContain("text-muted-foreground");
    expect(container.querySelector(".sr-only")).toHaveAttribute("aria-live", "off");
    rerender(<CharacterCounter value="123456789" max={10} />);
    expect(container.querySelector("p")!.className).toContain("text-warning");
    expect(container.querySelector(".sr-only")).toHaveTextContent("1 character left");
    expect(container.querySelector(".sr-only")).toHaveAttribute("aria-live", "polite");
    rerender(<CharacterCounter value="12345678901234" max={10} />);
    expect(container.querySelector("p")!.className).toContain("text-destructive");
    expect(container.querySelector(".sr-only")).toHaveTextContent("4 characters over the limit");
  });
  it("counts an emoji once", () => {
    const { container } = render(<CharacterCounter value="a😀b" max={5} />);
    expect(container.querySelector("[aria-hidden=true]")).toHaveTextContent("3 / 5");
  });
});

describe("ResendTimer", () => {
  it("waits, enables, resends and restarts", async () => {
    vi.useFakeTimers(); vi.setSystemTime(0);
    const onResend = vi.fn().mockResolvedValue(undefined);
    render(<ResendTimer seconds={3} onResend={onResend} />);
    const btn = screen.getByRole("button", { name: "Resend code" });
    expect(btn).toBeDisabled();
    expect(screen.getByText(/Resend in 0:03/)).toBeInTheDocument();
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
    expect(btn).toBeEnabled();
    expect(screen.getByRole("status")).toHaveTextContent("You can resend the code now.");
    await act(async () => { fireEvent.click(btn); });
    expect(onResend).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Resend code" })).toBeDisabled();
    expect(screen.getByText(/Resend in 0:03/)).toBeInTheDocument();
  });
  it("does not restart on failure and stops at maxResends", async () => {
    vi.useFakeTimers();
    const onResend = vi.fn().mockRejectedValueOnce(new Error("x")).mockResolvedValue(undefined);
    render(<ResendTimer seconds={1} onResend={onResend} maxResends={1} />);
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    await act(async () => { fireEvent.click(screen.getByRole("button")); });
    expect(screen.getByRole("status")).toHaveTextContent("Could not resend");
    expect(screen.getByRole("button", { name: "Resend code" })).toBeEnabled();
    await act(async () => { fireEvent.click(screen.getByRole("button")); });
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("No more resends. Try again later.")).toBeInTheDocument();
  });
  it("can start ready with autoStart off", () => {
    render(<ResendTimer seconds={5} onResend={() => {}} autoStart={false} />);
    expect(screen.getByRole("button", { name: "Resend code" })).toBeDisabled();
  });
});

describe("AsyncValidationIndicator and AutosaveStatus", () => {
  it.each([["idle", ""], ["validating", "Checking..."], ["valid", "Available"], ["invalid", "Taken"]] as const)("indicator %s", (status, text) => {
    render(<AsyncValidationIndicator status={status} message="Taken" />);
    expect(screen.getByRole("status")).toHaveTextContent(text);
    expect(screen.getByRole("status")).toHaveAttribute("data-status", status);
  });
  it("indicator shows fallback invalid text", () => {
    render(<AsyncValidationIndicator status="invalid" />);
    expect(screen.getByRole("status")).toHaveTextContent("Not valid");
  });
  it("autosave shows saving, saved with relative time and retry on error", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<AutosaveStatus status="saving" />);
    expect(screen.getByRole("status")).toHaveTextContent("Saving...");
    rerender(<AutosaveStatus status="saved" savedAt={Date.now()} locale="en" />);
    expect(screen.getByRole("status")).toHaveTextContent("Saved just now");
    rerender(<AutosaveStatus status="saved" savedAt={Date.now() - 5 * 60e3} locale="en" />);
    expect(screen.getByRole("status")).toHaveTextContent("Saved 5 minutes ago");
    rerender(<AutosaveStatus status="saved" />);
    expect(screen.getByRole("status")).toHaveTextContent(/^✓Saved$/);
    rerender(<AutosaveStatus status="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByRole("button").className).toContain("min-h-11");
    rerender(<AutosaveStatus status="idle" />);
    expect(screen.getByRole("status")).toHaveTextContent("");
  });
});

describe("FormWizard", () => {
  const steps = (v1?: () => boolean | Promise<boolean>) => [
    { id: "a", label: "Account", content: <p>one</p>, validate: v1 },
    { id: "b", label: "Profile", content: <p>two</p> },
    { id: "c", label: "Confirm", content: <p>three</p> },
  ];
  it("moves through steps, marks progress and completes", async () => {
    const onComplete = vi.fn();
    render(<FormWizard steps={steps()} onComplete={onComplete} />);
    expect(screen.getByRole("heading", { level: 2, name: "Account" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    expect(screen.getByRole("list", { name: "Progress" }).querySelector("[aria-current=step]")).toHaveTextContent("Account");
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    expect(screen.getByText("two")).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Profile" }));
    expect(screen.getByRole("button", { name: /Account/ })).toBeInTheDocument();
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Finish" })); });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
  it("blocks Next when validate fails, supports async validate, Back and revisiting", async () => {
    let ok = false;
    render(<FormWizard steps={steps(async () => ok)} />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    expect(screen.getByText("one")).toBeInTheDocument();
    ok = true;
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    expect(screen.getByText("two")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByText("one")).toBeInTheDocument();
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Next" })); });
    fireEvent.click(screen.getByRole("button", { name: /Account/ }));
    expect(screen.getByText("one")).toBeInTheDocument();
  });
  it("controlled step, clamps out of range, and empty steps render nothing", () => {
    const onStepChange = vi.fn();
    const { container, rerender } = render(<FormWizard steps={steps()} step={1} onStepChange={onStepChange} />);
    expect(screen.getByText("two")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(onStepChange).toHaveBeenCalledWith(0);
    expect(screen.getByText("two")).toBeInTheDocument();
    rerender(<FormWizard steps={steps()} step={99} />);
    expect(screen.getByText("three")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Finish" })).toBeInTheDocument();
    rerender(<FormWizard steps={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
