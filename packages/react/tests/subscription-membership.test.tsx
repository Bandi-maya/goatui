import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PlanSwitchRow, NextShipmentCard, SkipPauseShipmentRow, PaymentMethodExpiryRow, BillingHistoryRow, SeatAddRow, UsageAllowanceMeter, CancelReasonChips, WinBackOfferCard, GiftMembershipCard, AutoRenewToggleRow, InvoiceAddressBlock } from "../src";

const basic = { id: "b", name: "Basic", price: 10, features: ["1 box"] };
const plus = { id: "p", name: "Plus", price: 16, features: ["2 boxes"] };

describe("PlanSwitchRow", () => {
  it("shows the price difference and switches", () => {
    const f = vi.fn();
    const { rerender } = render(<PlanSwitchRow current={basic} target={plus} effective="Starting Jan 3" onSwitch={f} />);
    expect(screen.getByText("+$6.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Switch to Plus" }));
    expect(f).toHaveBeenCalled();
    rerender(<PlanSwitchRow current={plus} target={basic} onSwitch={f} />);
    expect(screen.getByText("-$6.00")).toBeInTheDocument();
    rerender(<PlanSwitchRow current={basic} target={{ ...plus, price: 10 }} onSwitch={f} />);
    expect(screen.getByText("Same price")).toBeInTheDocument();
  });
});

describe("NextShipmentCard", () => {
  it("shows date, items, status and actions", () => {
    const d = vi.fn(); const e = vi.fn();
    render(<NextShipmentCard date="Tue, Dec 10" relative="in 6 days" status="Skipped" items={[{ id: "a", name: "Coffee" }]} onChangeDate={d} onEditItems={e} />);
    expect(screen.getByText("Tue, Dec 10")).toBeInTheDocument();
    expect(screen.getByText("Skipped")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Change date" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit items" }));
    expect(d).toHaveBeenCalled(); expect(e).toHaveBeenCalled();
  });
});

describe("SkipPauseShipmentRow", () => {
  it("chooses with click and arrows and shows a note", () => {
    const f = vi.fn();
    render(<SkipPauseShipmentRow date="Dec 10" value="ship" onValueChange={f} note="Next shipment moves to Jan 7" />);
    fireEvent.click(screen.getByRole("radio", { name: "Skip this one" }));
    expect(f).toHaveBeenCalledWith("skip");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Ship" }), { key: "ArrowRight" });
    expect(f).toHaveBeenLastCalledWith("skip");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Ship" }), { key: "ArrowLeft" });
    expect(f).toHaveBeenLastCalledWith("pause");
    expect(screen.getByRole("status")).toHaveTextContent("Jan 7");
  });
});

describe("PaymentMethodExpiryRow", () => {
  it("warns when expired, when expiring within 60 days, and not otherwise", () => {
    const { rerender } = render(<PaymentMethodExpiryRow brand="Visa" last4="4242" expMonth={11} expYear={2026} today="2026-12-01" />);
    expect(screen.getByRole("status")).toHaveTextContent("expired");
    rerender(<PaymentMethodExpiryRow brand="Visa" last4="4242" expMonth={12} expYear={2026} today="2026-12-01" />);
    expect(screen.getByRole("status")).toHaveTextContent("Expires soon");
    rerender(<PaymentMethodExpiryRow brand="Visa" last4="4242" expMonth={12} expYear={2028} today="2026-12-01" />);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("Expires 12/28")).toBeInTheDocument();
  });
  it("calls update", () => {
    const f = vi.fn();
    render(<PaymentMethodExpiryRow brand="Visa" last4="4242" expMonth={1} expYear={2030} today="2026-12-01" isDefault onUpdate={f} />);
    expect(screen.getByText("Default")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Update" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("BillingHistoryRow", () => {
  it("states status in text, links receipts, retries failed payments", () => {
    const r = vi.fn();
    const { rerender } = render(<BillingHistoryRow date="Dec 3" description="Plus plan" amount={16} status="paid" receiptHref="/r/1" />);
    expect(screen.getByText("Paid")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Receipt for Plus plan" })).toHaveAttribute("href", "/r/1");
    rerender(<BillingHistoryRow date="Dec 3" description="Plus plan" amount={16} status="failed" onRetry={r} receiptHref="/r/1" />);
    expect(screen.queryByRole("link")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(r).toHaveBeenCalled();
    expect(screen.getByText("$16.00")).toBeInTheDocument();
  });
});

describe("SeatAddRow", () => {
  it("validates email, trims on add, and explains a full plan", () => {
    const add = vi.fn();
    const { rerender } = render(<SeatAddRow email="bad" onEmailChange={() => {}} onAdd={add} seatsUsed={3} seatsTotal={5} />);
    expect(screen.getByRole("button", { name: "Add" })).toBeDisabled();
    expect(screen.getByText("3 of 5 seats used")).toBeInTheDocument();
    rerender(<SeatAddRow email=" a@b.co " onEmailChange={() => {}} onAdd={add} seatsUsed={5} seatsTotal={5} extraSeatPrice={4} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(add).toHaveBeenCalledWith("a@b.co");
    expect(screen.getByText(/extra seat adds \$4.00 per month/)).toBeInTheDocument();
    rerender(<SeatAddRow email="a@b.co" onEmailChange={() => {}} onAdd={add} seatsUsed={5} seatsTotal={5} error="Already a member" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Already a member");
  });
});

describe("UsageAllowanceMeter", () => {
  it("shows left, running low, and over with an upgrade action", () => {
    const up = vi.fn();
    const { rerender } = render(<UsageAllowanceMeter used={20} allowance={100} unit="GB" resets="Resets Jan 3" onUpgrade={up} />);
    expect(screen.getByText(/80 GB left/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Upgrade" })).toBeNull();
    rerender(<UsageAllowanceMeter used={85} allowance={100} unit="GB" onUpgrade={up} />);
    expect(screen.getByText(/running low/)).toBeInTheDocument();
    rerender(<UsageAllowanceMeter used={120} allowance={100} unit="GB" onUpgrade={up} />);
    expect(screen.getByText("Over by 20 GB")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
    expect(up).toHaveBeenCalled();
  });
});

describe("CancelReasonChips", () => {
  const reasons = [{ id: "a", label: "Too expensive" }, { id: "b", label: "Not using it" }, { id: "c", label: "Other" }];
  it("toggles and honors max", () => {
    const f = vi.fn();
    const { rerender } = render(<CancelReasonChips reasons={reasons} value={["a"]} onValueChange={f} />);
    expect(screen.getByRole("button", { name: /Too expensive/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Not using it" }));
    expect(f).toHaveBeenCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("button", { name: /Too expensive/ }));
    expect(f).toHaveBeenLastCalledWith([]);
    rerender(<CancelReasonChips reasons={reasons} value={["a"]} onValueChange={f} max={1} />);
    expect(screen.getByRole("button", { name: "Other" })).toBeDisabled();
  });
});

describe("WinBackOfferCard", () => {
  it("accepts and declines with equal buttons", () => {
    const a = vi.fn(); const d = vi.fn();
    render(<WinBackOfferCard headline="Stay for 50% off" terms="For 3 months" onAccept={a} onDecline={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Keep my plan with offer" }));
    fireEvent.click(screen.getByRole("button", { name: "No thanks, continue cancelling" }));
    expect(a).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
  });
});

describe("GiftMembershipCard", () => {
  const durations = [{ id: "3", label: "3 months", price: 30 }, { id: "12", label: "12 months", price: 99 }];
  const base = { durations, onDurationSelect: () => {}, onRecipientEmailChange: () => {}, message: "", onMessageChange: () => {}, onContinue: () => {} };
  it("needs a length and a valid email, shows the price and counts the message", () => {
    const go = vi.fn(); const pick = vi.fn();
    const { rerender } = render(<GiftMembershipCard {...base} duration={null} recipientEmail="a@b.co" onContinue={go} />);
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    rerender(<GiftMembershipCard {...base} duration="12" recipientEmail="nope" onContinue={go} />);
    expect(screen.getByRole("button", { name: "Continue, $99.00" })).toBeDisabled();
    rerender(<GiftMembershipCard {...base} duration="12" recipientEmail="a@b.co" message="Enjoy" onContinue={go} onDurationSelect={pick} />);
    expect(screen.getByText("5/140")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /3 months/ }));
    expect(pick).toHaveBeenCalledWith("3");
    fireEvent.click(screen.getByRole("button", { name: "Continue, $99.00" }));
    expect(go).toHaveBeenCalled();
  });
});

describe("AutoRenewToggleRow", () => {
  it("toggles and describes each state", () => {
    const f = vi.fn();
    const { rerender } = render(<AutoRenewToggleRow checked onCheckedChange={f} renewsOn="Jan 3, 2027" renewalAmount="$14.00" />);
    expect(screen.getByRole("status")).toHaveTextContent("Renews on Jan 3, 2027 for $14.00");
    fireEvent.click(screen.getByRole("switch", { name: "Auto-renew" }));
    expect(f).toHaveBeenCalledWith(false);
    rerender(<AutoRenewToggleRow checked={false} onCheckedChange={f} renewsOn="Jan 3, 2027" />);
    expect(screen.getByRole("status")).toHaveTextContent("Ends on Jan 3, 2027. You will not be charged again.");
  });
});

describe("InvoiceAddressBlock", () => {
  it("shows company first, tax id and edit", () => {
    const f = vi.fn();
    render(<InvoiceAddressBlock name="Maya B" company="Goat Labs" lines={["1 Main St", "Springfield"]} taxId="VAT DE123" email="ap@goat.co" onEdit={f} />);
    expect(screen.getByText("Goat Labs")).toBeInTheDocument();
    expect(screen.getByText("VAT DE123")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit invoice address" }));
    expect(f).toHaveBeenCalled();
  });
});
