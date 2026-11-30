import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { TicketTierSelectorRow } from "../src/components/ticket-tier-selector-row";
import { LineupScheduleTimeline } from "../src/components/lineup-schedule-timeline";
import { WaitlistJoinCard } from "../src/components/waitlist-join-card";
import { TransferTicketRow } from "../src/components/transfer-ticket-row";
import { PromoCodeField } from "../src/components/promo-code-field";

describe("TicketTierSelectorRow", () => {
  it("steps within 0 and max", () => {
    const onQuantityChange = vi.fn();
    render(<TicketTierSelectorRow name="VIP" price={120} max={2} onQuantityChange={onQuantityChange} />);
    expect(screen.getByRole("button", { name: "Remove one VIP ticket" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Add one VIP ticket" }));
    fireEvent.click(screen.getByRole("button", { name: "Add one VIP ticket" }));
    expect(screen.getByLabelText("VIP quantity")).toHaveTextContent("2");
    expect(screen.getByRole("button", { name: "Add one VIP ticket" })).toBeDisabled();
    expect(onQuantityChange).toHaveBeenLastCalledWith(2);
  });
  it("shows Sold out with no stepper", () => {
    render(<TicketTierSelectorRow name="VIP" price={120} soldOut />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("follows a controlled quantity", () => {
    render(<TicketTierSelectorRow name="GA" price={30} quantity={3} />);
    fireEvent.click(screen.getByRole("button", { name: "Add one GA ticket" }));
    expect(screen.getByLabelText("GA quantity")).toHaveTextContent("3");
  });
});

describe("LineupScheduleTimeline", () => {
  const stages = [{ stage: "Main stage", slots: [{ time: "18:00", artist: "Aria" }, { time: "19:30", artist: "Bolt" }] }, { stage: "Tent", slots: [{ time: "18:30", artist: "Cove" }] }];
  it("groups by stage and toggles saved slots", () => {
    const onSavedChange = vi.fn();
    render(<LineupScheduleTimeline stages={stages} onSavedChange={onSavedChange} />);
    expect(screen.getByRole("region", { name: "Main stage schedule" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Tent schedule" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save Bolt" }));
    expect(onSavedChange).toHaveBeenCalledWith(["Bolt"]);
    expect(screen.getByRole("button", { name: "Save Bolt" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Saved")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Save Bolt" }));
    expect(onSavedChange).toHaveBeenLastCalledWith([]);
  });
});

describe("WaitlistJoinCard", () => {
  it("joins and leaves with words and place in line", () => {
    const onJoinedChange = vi.fn();
    render(<WaitlistJoinCard event="Indie Night" position={12} onJoinedChange={onJoinedChange} />);
    expect(screen.getByText("Indie Night is sold out")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Join waitlist" }));
    expect(onJoinedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("status")).toHaveTextContent("number 12 in line");
    fireEvent.click(screen.getByRole("button", { name: "Leave waitlist" }));
    expect(screen.getByRole("button", { name: "Join waitlist" })).toBeInTheDocument();
  });
});

describe("TransferTicketRow", () => {
  it("validates the email before sending", () => {
    const onTransfer = vi.fn();
    render(<TransferTicketRow ticketLabel="Seat B4" onTransfer={onTransfer} />);
    fireEvent.change(screen.getByLabelText("Recipient email"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Send ticket" }));
    expect(screen.getByRole("alert")).toHaveTextContent("valid email");
    expect(onTransfer).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Recipient email"), { target: { value: " sam@example.com " } });
    fireEvent.click(screen.getByRole("button", { name: "Send ticket" }));
    expect(onTransfer).toHaveBeenCalledWith("sam@example.com");
    expect(screen.queryByRole("alert")).toBeNull();
  });
  it("shows pending and accepted in words", () => {
    const onCancelTransfer = vi.fn();
    const { rerender } = render(<TransferTicketRow ticketLabel="Seat B4" status="pending" recipient="sam@example.com" onCancelTransfer={onCancelTransfer} />);
    expect(screen.getByRole("status")).toHaveTextContent("Waiting for sam@example.com to accept");
    fireEvent.click(screen.getByRole("button", { name: "Cancel transfer" }));
    expect(onCancelTransfer).toHaveBeenCalled();
    rerender(<TransferTicketRow ticketLabel="Seat B4" status="accepted" recipient="sam@example.com" />);
    expect(screen.getByRole("status")).toHaveTextContent("Accepted by sam@example.com");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("PromoCodeField", () => {
  it("uppercases, disables Apply when empty, and reports the code", () => {
    const onApply = vi.fn();
    render(<PromoCodeField onApply={onApply} />);
    expect(screen.getByRole("button", { name: "Apply" })).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Promo code"), { target: { value: "save10" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(onApply).toHaveBeenCalledWith("SAVE10");
  });
  it("shows the invalid message as an alert", () => {
    render(<PromoCodeField status="invalid" message="This code has expired." />);
    expect(screen.getByRole("alert")).toHaveTextContent("This code has expired.");
    expect(screen.getByLabelText("Promo code")).toHaveAttribute("aria-invalid", "true");
  });
  it("shows applied with Remove", () => {
    const onRemove = vi.fn();
    render(<PromoCodeField status="applied" appliedCode="SAVE10" message="10% off" onRemove={onRemove} />);
    expect(screen.getByRole("status")).toHaveTextContent("SAVE10 applied · 10% off");
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalled();
  });
});
