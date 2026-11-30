import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { KitchenOrderTicket } from "../src/components/kitchen-order-ticket";
import { SoldOutSwitchRow } from "../src/components/sold-out-switch-row";
import { StationLoadBar } from "../src/components/station-load-bar";
import { SalesTodayTile } from "../src/components/sales-today-tile";
import { LowStockRow } from "../src/components/low-stock-row";
import { TableTurnTile } from "../src/components/table-turn-tile";
import { TipPoolSplitRow } from "../src/components/tip-pool-split-row";
import { InspectionCheckRow } from "../src/components/inspection-check-row";
import { DeliveryWindowRow } from "../src/components/delivery-window-row";
import { WasteLogRow } from "../src/components/waste-log-row";
import { ShiftSwapRow } from "../src/components/shift-swap-row";
import { ReviewReplyRow } from "../src/components/review-reply-row";

describe("kitchen family", () => {
  it("KitchenOrderTicket words the timer state and fires Done and Bump", () => {
    const d = vi.fn(), b = vi.fn();
    const { rerender } = render(<KitchenOrderTicket number="42" channel="Pickup" lines={[{ qty: 2, name: "Tacos", note: "No onion" }]} elapsed={125} target={600} onDone={d} onBump={b} />);
    expect(screen.getByRole("timer").textContent).toBe("2:05");
    expect(screen.getByText("On time")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    fireEvent.click(screen.getByRole("button", { name: "Bump" }));
    expect(d).toHaveBeenCalled();
    expect(b).toHaveBeenCalled();
    rerender(<KitchenOrderTicket number="42" channel="Pickup" lines={[]} elapsed={700} target={600} />);
    expect(screen.getByText("Slow")).toBeTruthy();
    rerender(<KitchenOrderTicket number="42" channel="Pickup" lines={[]} elapsed={950} target={600} />);
    expect(screen.getByText("Late")).toBeTruthy();
  });
  it("SoldOutSwitchRow toggles and says so in words", () => {
    const fn = vi.fn();
    render(<SoldOutSwitchRow name="Fish tacos" price="9.50" onSoldOutChange={fn} />);
    const s = screen.getByRole("switch");
    expect(s.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByText("9.50, Available")).toBeTruthy();
    fireEvent.click(s);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("9.50, Sold out")).toBeTruthy();
  });
  it("StationLoadBar names the load and shows overflow", () => {
    const { rerender } = render(<StationLoadBar station="Grill" open={2} capacity={6} />);
    expect(screen.getByText("Light, 2 of 6")).toBeTruthy();
    rerender(<StationLoadBar station="Grill" open={8} capacity={6} />);
    expect(screen.getByText("Over capacity, 8 of 6")).toBeTruthy();
    expect(screen.getByText("+2")).toBeTruthy();
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("6");
  });
  it("SalesTodayTile shows total, change direction and orders", () => {
    render(<SalesTodayTile total="1,240" orders={58} changePercent={-8} hourly={[10, 40, 25, 60]} />);
    expect(screen.getByText("$1,240")).toBeTruthy();
    expect(screen.getByText("8% down")).toBeTruthy();
    expect(screen.getByText(/58 orders/)).toBeTruthy();
    expect(screen.getByText("Now")).toBeTruthy();
  });
  it("LowStockRow says Low, Out or OK and disables Reorder when fine", () => {
    const fn = vi.fn();
    const { rerender } = render(<LowStockRow item="Limes" left={2} par={5} unit="kg" onReorder={fn} />);
    expect(screen.getByText("Low")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reorder Limes" }));
    expect(fn).toHaveBeenCalled();
    rerender(<LowStockRow item="Limes" left={0} par={5} unit="kg" />);
    expect(screen.getByText("Out")).toBeTruthy();
    rerender(<LowStockRow item="Limes" left={9} par={5} unit="kg" />);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });
  it("TableTurnTile words the gap to target and counts tables", () => {
    render(<TableTurnTile average={58} target={50} turns={14} seated={6} tables={10} />);
    expect(screen.getByText("8 min over target")).toBeTruthy();
    expect(screen.getByText("6 of 10 tables seated")).toBeTruthy();
  });
  it("TipPoolSplitRow splits by hours", () => {
    render(<TipPoolSplitRow name="Dana" role="Server" hours={6} poolHours={24} pool={200} />);
    expect(screen.getByText("$50.00")).toBeTruthy();
    expect(screen.getByText("6 h of 24 h, 25% of pool")).toBeTruthy();
  });
  it("InspectionCheckRow picks a result and clears it on a second press", () => {
    const fn = vi.fn();
    render(<InspectionCheckRow check="Fridge at or below 5 C" area="Cold storage" onResultChange={fn} />);
    expect(screen.getByText("Cold storage, Not checked")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Fail" }));
    expect(fn).toHaveBeenLastCalledWith("fail");
    expect(screen.getByText("Cold storage, Failed")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Fail" }));
    expect(fn).toHaveBeenLastCalledWith("open");
  });
  it("DeliveryWindowRow offers Receive only while arriving or late", () => {
    const fn = vi.fn();
    const { rerender } = render(<DeliveryWindowRow supplier="Green Farm" goods="Produce" from="07:00" to="09:00" state="scheduled" />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<DeliveryWindowRow supplier="Green Farm" goods="Produce" from="07:00" to="09:00" state="late" lateBy={25} onReceive={fn} />);
    expect(screen.getByText(/Late by 25 min/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Receive Green Farm" }));
    expect(fn).toHaveBeenCalled();
  });
  it("WasteLogRow shows reason words and cost and undoes", () => {
    const fn = vi.fn();
    render(<WasteLogRow item="Salmon" qty="1.2 kg" reason="spoiled" cost="18.40" by="Sam" onUndo={fn} />);
    expect(screen.getByText("Spoiled, Sam")).toBeTruthy();
    expect(screen.getByText("$18.40")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Undo Salmon" }));
    expect(fn).toHaveBeenCalled();
  });
  it("ShiftSwapRow approves and declines only while pending", () => {
    const a = vi.fn(), d = vi.fn();
    const { rerender } = render(<ShiftSwapRow from="Dana" to="Leo" shift="Sat 17:00 to 23:00, Grill" status="pending" onApprove={a} onDecline={d} />);
    expect(screen.getByText("Waiting for a manager")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(a).toHaveBeenCalled();
    expect(d).toHaveBeenCalled();
    rerender(<ShiftSwapRow from="Dana" shift="Sat" status="approved" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("ReviewReplyRow opens a box, counts characters and sends", () => {
    const fn = vi.fn();
    render(<ReviewReplyRow author="Priya" rating={4} text="Great tacos, slow service." onReply={fn} />);
    expect(screen.getByText(/4 of 5$/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reply" }));
    expect((screen.getByRole("button", { name: "Send" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText("Reply to Priya"), { target: { value: "Thanks, we are fixing that." } });
    expect(screen.getByText("27 of 500")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(fn).toHaveBeenCalledWith("Thanks, we are fixing that.");
    expect(screen.getByText("Your reply")).toBeTruthy();
  });
});
