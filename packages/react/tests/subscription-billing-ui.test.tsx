import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ProrationConfirmCard,
  CancelReasonPicker,
  PauseSubscriptionCard,
  AddonToggleList,
  TrialEndingCard,
  RefundStatusCard,
  CardExpiryNotice,
  SubscriptionLinesCard,
  DowngradeLossCard,
  PaymentRetryTimeline,
  BillingEmailPrefs,
  WinbackOfferCard,
} from "../src";

describe("ProrationConfirmCard", () => {
  it("computes due today from credit and charge lines", () => {
    render(<ProrationConfirmCard />);
    // -690 + 1450 + 137 = 897
    expect(screen.getAllByText(/897/).length).toBeGreaterThan(0);
  });
  it("fires onConfirm", () => {
    const onConfirm = vi.fn();
    render(<ProrationConfirmCard onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole("button", { name: /confirm switch/i }));
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe("CancelReasonPicker", () => {
  it("gates submission on a picked reason and reveals the comment box", () => {
    const onSubmit = vi.fn();
    render(<CancelReasonPicker onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: /continue cancellation/i });
    expect((submit as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText(/missing a feature/i));
    fireEvent.change(screen.getByLabelText(/which feature is missing/i), { target: { value: "API access" } });
    fireEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledWith("cr-2", "API access");
  });
});

describe("PauseSubscriptionCard", () => {
  it("reports the chosen duration and a resume date", () => {
    const onPause = vi.fn();
    render(<PauseSubscriptionCard onPause={onPause} />);
    fireEvent.click(screen.getByLabelText("3 months"));
    fireEvent.click(screen.getByRole("button", { name: /pause subscription/i }));
    const [id, date] = onPause.mock.calls[0];
    expect(id).toBe("pd-3");
    expect(date instanceof Date).toBe(true);
  });
});

describe("AddonToggleList", () => {
  it("sums enabled add-on prices", () => {
    const onChange = vi.fn();
    render(<AddonToggleList onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: /priority support/i }));
    // default has 199; adding 499 -> 698
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining(["sa-2"]), 698);
  });
});

describe("TrialEndingCard", () => {
  it("reports the keep or cancel choice", () => {
    const onSelect = vi.fn();
    render(<TrialEndingCard daysLeft={4} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /keep the plan/i }));
    expect(onSelect).toHaveBeenCalledWith("keep");
  });
});

describe("RefundStatusCard", () => {
  it("marks stages up to the current one as done", () => {
    render(<RefundStatusCard stage="processed" />);
    expect(screen.getByText("Requested")).toBeTruthy();
    expect(screen.getByText("Processed")).toBeTruthy();
    expect(screen.getByText("Credited")).toBeTruthy();
  });
});

describe("CardExpiryNotice", () => {
  it("dismisses itself", () => {
    render(<CardExpiryNotice />);
    fireEvent.click(screen.getByRole("button", { name: /dismiss card expiry/i }));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("SubscriptionLinesCard", () => {
  it("totals the line items", () => {
    render(<SubscriptionLinesCard />);
    // 999 + 450 + 199 = 1,648
    expect(screen.getByText(/1,648/)).toBeTruthy();
  });
});

describe("DowngradeLossCard", () => {
  it("lists losses and fires keep", () => {
    const onKeep = vi.fn();
    render(<DowngradeLossCard onKeep={onKeep} />);
    expect(screen.getByText(/unlimited projects/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /keep pro/i }));
    expect(onKeep).toHaveBeenCalled();
  });
});

describe("PaymentRetryTimeline", () => {
  it("shows failed and scheduled attempts", () => {
    render(<PaymentRetryTimeline />);
    expect(screen.getAllByText(/card declined/).length).toBe(2);
    expect(screen.getByText(/2 Dec - final retry/)).toBeTruthy();
  });
});

describe("BillingEmailPrefs", () => {
  it("locks receipts and toggles other prefs", () => {
    const onChange = vi.fn();
    render(<BillingEmailPrefs onChange={onChange} />);
    const receipts = screen.getByRole("switch", { name: /email me: receipts/i });
    fireEvent.click(receipts);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("switch", { name: /plan changes/i }));
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining(["bp-4"]));
  });
});

describe("WinbackOfferCard", () => {
  it("confirms the accepted state", () => {
    const onSelect = vi.fn();
    render(<WinbackOfferCard onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /take the offer/i }));
    expect(onSelect).toHaveBeenCalledWith(true);
    expect(screen.getByText(/offer applied/i)).toBeTruthy();
  });
});
