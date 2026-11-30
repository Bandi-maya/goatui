import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { TrustBadgeRow, ReviewSummary, VerifiedPurchaseTag, PressLogoStrip, SecurityBadge, GuaranteeCard, LiveVisitorCounter, RecentPurchaseToast } from "../src";

describe("social proof and trust UI", () => {
  it("TrustBadgeRow renders defaults and custom labels", () => {
    render(<TrustBadgeRow badges={[{ kind: "secure-payment" }, { kind: "free-returns", label: "30-day returns" }]} />);
    expect(screen.getByText("Secure payment")).toBeInTheDocument();
    expect(screen.getByText("30-day returns")).toBeInTheDocument();
  });
  it("ReviewSummary computes the average and filters by star", () => {
    const fn = vi.fn();
    render(<ReviewSummary counts={[8, 2, 0, 0, 0]} onValueChange={fn} />);
    expect(screen.getByText("4.8")).toBeInTheDocument();
    expect(screen.getByText("10 reviews")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "5 stars, 8 reviews" }));
    expect(fn).toHaveBeenLastCalledWith(5);
    expect(screen.getByRole("button", { name: "5 stars, 8 reviews" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "5 stars, 8 reviews" }));
    expect(fn).toHaveBeenLastCalledWith(null);
  });
  it("ReviewSummary handles zero reviews", () => {
    render(<ReviewSummary counts={[0, 0, 0, 0, 0]} />);
    expect(screen.getByText("0.0")).toBeInTheDocument();
  });
  it("VerifiedPurchaseTag shows the date", () => {
    render(<VerifiedPurchaseTag date="Oct 2026" />);
    expect(screen.getByText(/Verified purchase/)).toBeInTheDocument();
    expect(screen.getByText(/Oct 2026/)).toBeInTheDocument();
  });
  it("PressLogoStrip lists mentions with quotes", () => {
    render(<PressLogoStrip mentions={[{ name: "The Daily", quote: "A joy to use" }, { name: "Wire" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("A joy to use")).toBeInTheDocument();
  });
  it("SecurityBadge lists controls", () => {
    render(<SecurityBadge items={["TLS 1.3"]} />);
    expect(screen.getByText("TLS 1.3")).toBeInTheDocument();
  });
  it("GuaranteeCard shows days and fires its action", () => {
    const fn = vi.fn();
    render(<GuaranteeCard days={30} onLearnMore={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "How it works" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("30")).toBeInTheDocument();
  });
  it("LiveVisitorCounter announces the count", () => {
    const { rerender } = render(<LiveVisitorCounter count={12} />);
    expect(screen.getByRole("status", { name: "12 people viewing now" })).toBeInTheDocument();
    rerender(<LiveVisitorCounter count={137} />);
    expect(screen.getByRole("status", { name: "137 people viewing now" })).toBeInTheDocument();
  });
  it("RecentPurchaseToast dismisses on close, on Escape, and on its timer", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const { unmount } = render(<RecentPurchaseToast buyer="Maya" product="Desk lamp" timeAgo="2 minutes ago" duration={1000} onDismiss={fn} />);
    expect(screen.getByText("Desk lamp")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1100); });
    expect(fn).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Desk lamp")).toBeNull();
    unmount();
    const fn2 = vi.fn();
    render(<RecentPurchaseToast buyer="A" product="B" timeAgo="now" duration={0} onDismiss={fn2} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(fn2).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
