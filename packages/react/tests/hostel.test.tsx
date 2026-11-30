import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HostelDormBedRow } from "../src/components/hostel-dorm-bed-row";
import { HostelRoomTypeRow } from "../src/components/hostel-room-type-row";
import { HostelCheckinRow } from "../src/components/hostel-checkin-row";
import { HostelLockerRow } from "../src/components/hostel-locker-row";
import { HostelKitchenRotaRow } from "../src/components/hostel-kitchen-rota-row";
import { HostelBreakfastRow } from "../src/components/hostel-breakfast-row";
import { HostelEventRow } from "../src/components/hostel-event-row";
import { HostelLaundryTokenRow } from "../src/components/hostel-laundry-token-row";
import { HostelLinenHireRow } from "../src/components/hostel-linen-hire-row";
import { HostelCityTaxRow } from "../src/components/hostel-city-tax-row";
import { HostelLuggageRow } from "../src/components/hostel-luggage-row";
import { HostelBuddyBoardRow } from "../src/components/hostel-buddy-board-row";

describe("hostel family", () => {
  it("HostelDormBedRow picks a free bed and marks taken ones", () => {
    const fn = vi.fn();
    render(<HostelDormBedRow dorm="Dorm" price={22} beds={[{ id: "1", label: "1", kind: "lower" as const, taken: true }, { id: "2", label: "2", kind: "upper" as const }, { id: "3", label: "3", kind: "pod" as const }]} onSelectedChange={fn} />);
    expect(screen.getByText("Taken")).toBeTruthy();
    expect(screen.getAllByRole("radio").length).toBe(2);
    fireEvent.click(screen.getByRole("radio", { name: "Bed 3, Pod" }));
    expect(fn).toHaveBeenCalledWith("3");
    expect(screen.getByText("Bed 3, Pod", { selector: "p" })).toBeTruthy();
    expect(screen.getByText("$22.00 a night")).toBeTruthy();
  });
  it("HostelRoomTypeRow disables sold out rooms", () => {
    const fn = vi.fn();
    render(<HostelRoomTypeRow onSelectedChange={fn} rooms={[{ id: "a", name: "Double", sleeps: 2, price: 78, beds: "Double bed", left: 1 }, { id: "b", name: "Bunk", sleeps: 4, price: 110, beds: "Bunks", left: 0 }]} />);
    expect(screen.getByText("Only 1 left")).toBeTruthy();
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(fn).toHaveBeenCalledWith("a");
  });
  it("HostelCheckinRow words late arrival", () => {
    const fn = vi.fn();
    render(<HostelCheckinRow from="14:00" until="22:00" lateNote="Use the code" onLateChange={fn} />);
    expect(screen.getByText("Arriving in desk hours")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Late arrival noted")).toBeTruthy();
    expect(screen.getByText("Use the code")).toBeTruthy();
  });
  it("HostelLockerRow words padlock hire", () => {
    render(<HostelLockerRow locker="14" padlockFee={3} />);
    expect(screen.getByText("Bring your own padlock")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("Padlock hired, $3.00")).toBeTruthy();
  });
  it("HostelKitchenRotaRow ticks only your shifts", () => {
    const fn = vi.fn();
    render(<HostelKitchenRotaRow onDoneChange={fn} shifts={[{ id: "a", day: "Wed", task: "Wash up", mine: true }, { id: "b", day: "Fri", task: "Bins" }]} />);
    expect(screen.getByText("0 of 1 of your shifts done")).toBeTruthy();
    expect(screen.getAllByRole("checkbox").length).toBe(1);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(fn).toHaveBeenCalledWith("a", true);
    expect(screen.getByText("1 of 1 of your shifts done")).toBeTruthy();
  });
  it("HostelBreakfastRow words included and priced", () => {
    const { rerender } = render(<HostelBreakfastRow included hours="07:30 to 10:00" />);
    expect(screen.getByText("Breakfast included")).toBeTruthy();
    rerender(<HostelBreakfastRow included={false} hours="07:30 to 10:00" price={5} />);
    expect(screen.getByText("Breakfast not included, $5.00 each")).toBeTruthy();
  });
  it("HostelEventRow joins and disables when full", () => {
    const fn = vi.fn();
    const { rerender } = render(<HostelEventRow key="a" event="Quiz" when="21:00" going={5} spotsLeft={4} onJoinedChange={fn} />);
    expect(screen.getByText("5 going, 4 places left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("You and 5 others going, 4 places left")).toBeTruthy();
    rerender(<HostelEventRow key="b" event="Quiz" when="21:00" going={11} spotsLeft={0} />);
    expect((screen.getByRole("button", { name: "Join" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("11 going, Full")).toBeTruthy();
  });
  it("HostelLaundryTokenRow steps and stops at the ends", () => {
    const fn = vi.fn();
    render(<HostelLaundryTokenRow tokenPrice={2} max={2} onCountChange={fn} />);
    expect(screen.getByText("No tokens")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Fewer tokens" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "More tokens" }));
    fireEvent.click(screen.getByRole("button", { name: "More tokens" }));
    expect(fn).toHaveBeenLastCalledWith(2);
    expect(screen.getByText("2 tokens, $4.00")).toBeTruthy();
    expect((screen.getByRole("button", { name: "More tokens" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("HostelLinenHireRow totals hired items", () => {
    const fn = vi.fn();
    render(<HostelLinenHireRow onHireChange={fn} items={[{ id: "s", name: "Sheet set", price: 4 }, { id: "t", name: "Towel", price: 3 }]} />);
    expect(screen.getByText("Nothing hired")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    fireEvent.click(screen.getAllByRole("checkbox")[1]);
    expect(fn).toHaveBeenCalledWith("t", true);
    expect(screen.getByText("2 items, $7.00")).toBeTruthy();
  });
  it("HostelCityTaxRow works the total and exemptions", () => {
    const { rerender } = render(<HostelCityTaxRow rate={2} nights={3} guests={2} />);
    expect(screen.getByText("$12.00")).toBeTruthy();
    rerender(<HostelCityTaxRow rate={2} nights={3} guests={2} exempt={2} />);
    expect(screen.getByText("Nothing to pay")).toBeTruthy();
    expect(screen.getByText(/2 exempt/)).toBeTruthy();
  });
  it("HostelLuggageRow words storage", () => {
    const fn = vi.fn();
    render(<HostelLuggageRow checkout="10:30" storedUntil="Until 20:00" fee={2} onStoreChange={fn} />);
    expect(screen.getByText("No bag storage")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Bags stored, until 20:00")).toBeTruthy();
  });
  it("HostelBuddyBoardRow joins and leaves, className last", () => {
    const fn = vi.fn();
    const { container } = render(<HostelBuddyBoardRow className="mx-auto" onJoinedChange={fn} posts={[{ id: "a", name: "Mia", plan: "Tour", when: "10:00" }]} />);
    expect((container.firstChild as HTMLElement).className).toContain("mx-auto");
    fireEvent.click(screen.getByRole("button", { name: "Join" }));
    expect(fn).toHaveBeenCalledWith("a", true);
    expect(screen.getByText("Joined")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Leave" }).getAttribute("aria-pressed")).toBe("true");
  });
});
