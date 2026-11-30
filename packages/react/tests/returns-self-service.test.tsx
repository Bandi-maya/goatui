import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ReturnReasonPicker, ReturnMethodChooser, RefundTimelineStepper, ExchangeSizeRow, ReturnLabelCard, DropoffLocationRow, ReturnStatusBanner, RefundMethodChooser, ItemConditionChecklist, PickupSlotChips, TrackingMiniCard, ReturnWindowChip } from "../src";

describe("ReturnReasonPicker", () => {
  const reasons = [{ id: "a", label: "Wrong size" }, { id: "b", label: "Damaged", needsPhoto: true }];
  it("shows the photo hint only for reasons that need it", () => {
    const f = vi.fn();
    const { rerender } = render(<ReturnReasonPicker reasons={reasons} value="a" onValueChange={f} />);
    expect(screen.queryByText(/photo/)).toBeNull();
    rerender(<ReturnReasonPicker reasons={reasons} value="b" onValueChange={f} />);
    expect(screen.getByText(/Add a photo/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "Wrong size" }));
    expect(f).toHaveBeenCalledWith("a");
  });
  it("moves with arrow keys", () => {
    const f = vi.fn();
    render(<ReturnReasonPicker reasons={reasons} value="a" onValueChange={f} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Wrong size" }), { key: "ArrowDown" });
    expect(f).toHaveBeenCalledWith("b");
  });
});

describe("ReturnMethodChooser", () => {
  it("formats fees, shows Free and skips disabled methods on arrows", () => {
    const f = vi.fn();
    const methods = [{ id: "d", label: "Drop off", fee: 0 }, { id: "x", label: "Locker", fee: 2, disabled: true }, { id: "p", label: "Pickup", fee: 4.99 }];
    render(<ReturnMethodChooser methods={methods} value="d" onValueChange={f} feeNote="Free over $50" />);
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("$4.99")).toBeInTheDocument();
    expect(screen.getByText("Free over $50")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /Locker/ })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("radio", { name: /Drop off/ }), { key: "ArrowDown" });
    expect(f).toHaveBeenCalledWith("p");
  });
});

describe("RefundTimelineStepper", () => {
  it("marks done, current and upcoming with amounts", () => {
    render(<RefundTimelineStepper current={1} steps={[{ id: "1", label: "Approved" }, { id: "2", label: "Received", amount: 80 }, { id: "3", label: "Posted" }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("Approved, done");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[1]).toHaveTextContent("$80.00");
    expect(items[2]).toHaveTextContent("Posted, upcoming");
  });
});

describe("ExchangeSizeRow", () => {
  it("disables out of stock sizes", () => {
    const f = vi.fn();
    render(<ExchangeSizeRow title="Shirt" currentSize="M" value={null} onValueChange={f} sizes={[{ id: "S", label: "S", inStock: true }, { id: "XL", label: "XL", inStock: false }]} />);
    expect(screen.getByRole("radio", { name: "XL, out of stock" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "S" }));
    expect(f).toHaveBeenCalledWith("S");
    expect(screen.getByText("Now size M")).toBeInTheDocument();
  });
});

describe("ReturnLabelCard", () => {
  it("shows the code and the copied state", async () => {
    vi.useFakeTimers();
    const copy = vi.fn();
    render(<ReturnLabelCard qrSrc="q.png" code="RT-1" carrier="UPS" onCopyCode={copy} />);
    expect(screen.getByAltText("QR code for return RT-1")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Download" })).toBeNull();
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy code" })); });
    expect(copy).toHaveBeenCalledWith("RT-1");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1700); });
    expect(screen.getByRole("button", { name: "Copy code" })).toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("DropoffLocationRow", () => {
  it("expands hours and selects", () => {
    const f = vi.fn();
    render(<DropoffLocationRow name="Post" address="1 Main" todayHours="Open until 8 PM" hours={[{ day: "Sun", hours: "Closed" }]} onSelectLocation={f} />);
    expect(screen.queryByText("Closed")).toBeNull();
    const b = screen.getByRole("button", { name: "All hours" });
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Closed")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Select" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("ReturnStatusBanner", () => {
  it("uses stage copy, actions and alert role for rejection", () => {
    const f = vi.fn();
    const { rerender } = render(<ReturnStatusBanner stage="label-ready" onAction={f} />);
    expect(screen.getByText("Your return label is ready")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "View label" }));
    expect(f).toHaveBeenCalled();
    rerender(<ReturnStatusBanner stage="received" onAction={f} />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ReturnStatusBanner stage="rejected" detail="Worn" onAction={f} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Worn");
  });
});

describe("RefundMethodChooser", () => {
  it("computes store credit with the bonus", () => {
    const f = vi.fn();
    render(<RefundMethodChooser amount={80} bonusPercent={10} value={null} onValueChange={f} />);
    expect(screen.getByText("$88.00")).toBeInTheDocument();
    expect(screen.getByText("+10% bonus")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Store credit/ }));
    expect(f).toHaveBeenCalledWith("store-credit");
  });
  it("hides the bonus tag when none", () => {
    render(<RefundMethodChooser amount={80} value="original" onValueChange={() => {}} />);
    expect(screen.queryByText(/bonus/)).toBeNull();
  });
});

describe("ItemConditionChecklist", () => {
  it("locks Continue until required items are confirmed", () => {
    const go = vi.fn(), t = vi.fn();
    const items = [{ id: "1", label: "Tags", checked: false, required: true }, { id: "2", label: "Box", checked: false }];
    const { rerender } = render(<ItemConditionChecklist items={items} onToggle={t} onContinue={go} />);
    expect(screen.getByRole("button", { name: "1 to confirm" })).toBeDisabled();
    fireEvent.click(screen.getByLabelText(/Tags/));
    expect(t).toHaveBeenCalledWith("1");
    rerender(<ItemConditionChecklist items={[{ ...items[0], checked: true }, items[1]]} onToggle={t} onContinue={go} />);
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(go).toHaveBeenCalled();
  });
});

describe("PickupSlotChips", () => {
  it("disables full slots and skips them on arrows", () => {
    const f = vi.fn();
    render(<PickupSlotChips day="Tue" value="a" onValueChange={f} slots={[{ id: "a", time: "9 AM" }, { id: "b", time: "12 PM", full: true }, { id: "c", time: "3 PM" }]} />);
    expect(screen.getByRole("radio", { name: "12 PM, full" })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("radio", { name: "9 AM" }), { key: "ArrowRight" });
    expect(f).toHaveBeenCalledWith("c");
  });
});

describe("TrackingMiniCard", () => {
  it("clamps progress and shows ETA", () => {
    const { rerender } = render(<TrackingMiniCard carrier="UPS" trackingNumber="1Z" status="In transit" progress={0.6} eta="Dec 4" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
    expect(screen.getByText("Dec 4")).toBeInTheDocument();
    rerender(<TrackingMiniCard carrier="UPS" trackingNumber="1Z" status="Delivered" progress={3} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("ReturnWindowChip", () => {
  it("counts days and handles the edges", () => {
    const { rerender } = render(<ReturnWindowChip deadline="2026-12-20" today="2026-11-29" />);
    expect(screen.getByRole("status")).toHaveTextContent("21 days left to return");
    rerender(<ReturnWindowChip deadline="2026-11-30" today="2026-11-29" />);
    expect(screen.getByRole("status")).toHaveTextContent("1 day left to return");
    rerender(<ReturnWindowChip deadline="2026-11-29" today="2026-11-29" />);
    expect(screen.getByRole("status")).toHaveTextContent("Last day to return");
    rerender(<ReturnWindowChip deadline="2026-11-28" today="2026-11-29" />);
    expect(screen.getByRole("status")).toHaveTextContent("Return window closed");
  });
  it("counts across a month boundary", () => {
    render(<ReturnWindowChip deadline="2027-01-02" today="2026-12-30" />);
    expect(screen.getByRole("status")).toHaveTextContent("3 days left to return");
  });
});
