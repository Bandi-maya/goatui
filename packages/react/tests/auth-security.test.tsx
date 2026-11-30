import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  PasswordStrengthMeter,
  ResendCodeInput,
  PasskeyPromptCard,
  SocialLoginStack,
  MagicLinkSentCard,
  DeviceTrustPrompt,
  RecoveryCodesList,
  LoginAttemptRow,
  SessionTimeoutWarning,
  BiometricPromptBody,
  BotCheckSlider,
  AccountLockedCard,
} from "../src";


describe("ResendCodeInput", () => {
  it("gates resend behind the cooldown and restarts it", () => {
    vi.useFakeTimers();
    const onResend = vi.fn();
    render(<ResendCodeInput resendAfter={10} destination="bandi@example.com" onResend={onResend} />);
    expect(screen.getByTestId("resend-countdown").textContent).toBe("Resend in 10s");
    act(() => vi.advanceTimersByTime(10000));
    fireEvent.click(screen.getByRole("button", { name: "Resend code" }));
    expect(onResend).toHaveBeenCalled();
    expect(screen.getByTestId("resend-countdown").textContent).toBe("Resend in 10s");
    vi.useRealTimers();
  });
});

describe("PasskeyPromptCard", () => {
  it("fires continue and skip", () => {
    const onContinue = vi.fn();
    const onSkip = vi.fn();
    render(<PasskeyPromptCard onContinue={onContinue} onSkip={onSkip} />);
    fireEvent.click(screen.getByRole("button", { name: "Create passkey" }));
    expect(onContinue).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Not now" }));
    expect(onSkip).toHaveBeenCalled();
  });
});

describe("SocialLoginStack", () => {
  it("renders providers and reports picks", () => {
    const onProvider = vi.fn();
    render(<SocialLoginStack onProvider={onProvider} dividerLabel="or" />);
    fireEvent.click(screen.getByRole("button", { name: /Continue with GitHub/ }));
    expect(onProvider).toHaveBeenCalledWith("github");
    expect(screen.getByText("or")).toBeTruthy();
  });
});

describe("MagicLinkSentCard", () => {
  it("shows the email and gates resend", () => {
    vi.useFakeTimers();
    const onResend = vi.fn();
    render(<MagicLinkSentCard email="bandi@example.com" resendAfter={5} onResend={onResend} onChangeEmail={() => {}} />);
    expect(screen.getByText("bandi@example.com")).toBeTruthy();
    expect(screen.getByTestId("magic-resend-countdown")).toBeTruthy();
    act(() => vi.advanceTimersByTime(5000));
    fireEvent.click(screen.getByRole("button", { name: "Resend link" }));
    expect(onResend).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe("DeviceTrustPrompt", () => {
  it("lists device facts and fires trust decisions", () => {
    const onTrust = vi.fn();
    const onDeny = vi.fn();
    render(<DeviceTrustPrompt onTrust={onTrust} onDeny={onDeny} onNotNow={() => {}} />);
    expect(screen.getByText(/Pixel 8 Pro/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Trust device" }));
    expect(onTrust).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Don't trust" }));
    expect(onDeny).toHaveBeenCalled();
  });
});

describe("RecoveryCodesList", () => {
  it("copies all codes and reports downloads", () => {
    const onCopy = vi.fn();
    const onDownload = vi.fn();
    render(<RecoveryCodesList codes={["aaaa-1111", "bbbb-2222"]} onCopy={onCopy} onDownload={onDownload} />);
    fireEvent.click(screen.getByRole("button", { name: /Copy all/ }));
    expect(onCopy).toHaveBeenCalledWith("aaaa-1111\nbbbb-2222");
    fireEvent.click(screen.getByRole("button", { name: /Download/ }));
    expect(onDownload).toHaveBeenCalledWith("aaaa-1111\nbbbb-2222");
  });
});

describe("LoginAttemptRow", () => {
  it("shows attempt facts and fires both responses", () => {
    const onMe = vi.fn();
    const onSecure = vi.fn();
    render(<LoginAttemptRow onConfirmMe={onMe} onSecureAccount={onSecure} />);
    expect(screen.getByText(/Mumbai, India/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "This was me" }));
    expect(onMe).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Secure my account" }));
    expect(onSecure).toHaveBeenCalled();
  });
});

describe("SessionTimeoutWarning", () => {
  it("counts down and signs out at zero", () => {
    vi.useFakeTimers();
    const onSignOut = vi.fn();
    render(<SessionTimeoutWarning secondsLeft={3} onSignOut={onSignOut} onStaySignedIn={() => {}} />);
    expect(screen.getByTestId("session-countdown").textContent).toBe("3s");
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByTestId("session-countdown").textContent).toBe("0s");
    expect(onSignOut).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe("BiometricPromptBody", () => {
  it("fires biometric and fallback choices", () => {
    const onBio = vi.fn();
    const onFallback = vi.fn();
    render(<BiometricPromptBody onBiometric={onBio} onFallback={onFallback} />);
    fireEvent.click(screen.getByRole("button", { name: "Use biometrics" }));
    expect(onBio).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Use password instead" }));
    expect(onFallback).toHaveBeenCalled();
  });
});

describe("BotCheckSlider", () => {
  it("verifies via keyboard End key and reports once", () => {
    const onVerified = vi.fn();
    render(<BotCheckSlider onVerified={onVerified} />);
    const slider = screen.getByRole("slider");
    expect(slider.getAttribute("aria-valuenow")).toBe("0");
    fireEvent.keyDown(slider, { key: "End" });
    expect(slider.getAttribute("aria-valuenow")).toBe("100");
    expect(onVerified).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("bot-check-status").textContent).toBe("Verified");
  });

  it("moves with arrow keys without verifying early", () => {
    render(<BotCheckSlider onVerified={() => {}} />);
    const slider = screen.getByRole("slider");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider.getAttribute("aria-valuenow")).toBe("10");
  });
});

describe("AccountLockedCard", () => {
  it("shows the lock info, retry and support link", () => {
    const onRetry = vi.fn();
    render(<AccountLockedCard onRetry={onRetry} supportHref="/support" />);
    expect(screen.getByText("Try again in 15 minutes")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Contact support" }).getAttribute("href")).toBe("/support");
  });
});
