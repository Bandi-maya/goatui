import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ShowtimeFormatRow } from "../src/components/showtime-format-row";
import { SeatTierPriceRow } from "../src/components/seat-tier-price-row";
import { ConcessionComboRow } from "../src/components/concession-combo-row";
import { AgeRatingNoteRow } from "../src/components/age-rating-note-row";
import { AuditoriumRow } from "../src/components/auditorium-row";
import { PointsEarnRow } from "../src/components/points-earn-row";
import { TrailerStartNoteRow } from "../src/components/trailer-start-note-row";
import { AccessibleScreeningRow } from "../src/components/accessible-screening-row";
import { GroupBookingDiscountRow } from "../src/components/group-booking-discount-row";
import { GiftCardBalanceRow } from "../src/components/gift-card-balance-row";
import { ShowingStatusRow } from "../src/components/showing-status-row";
import { ExchangeWindowRow } from "../src/components/exchange-window-row";

describe("cinema family", () => {
  it("ShowtimeFormatRow picks a format and words extras", () => {
    const fn = vi.fn();
    render(<ShowtimeFormatRow time="19:30" defaultSelected="2d" onSelectedChange={fn} formats={[{ id: "2d", label: "Standard 2D" }, { id: "3d", label: "3D", extra: 3, note: "Glasses" }]} />);
    expect(screen.getByText("19:30")).toBeTruthy();
    expect(screen.getByText("No extra")).toBeTruthy();
    expect(screen.getByText("+$3.00, Glasses")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /3D/ }));
    expect(fn).toHaveBeenLastCalledWith("3d");
    expect(screen.getAllByText("Selected").length).toBe(1);
    fireEvent.keyDown(screen.getByRole("radio", { name: /3D/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("2d");
  });
  it("SeatTierPriceRow words seats left and disables sold out", () => {
    const fn = vi.fn();
    render(<SeatTierPriceRow onSelectedChange={fn} tiers={[{ id: "a", name: "Standard", price: 11, left: 42 }, { id: "b", name: "Premium", price: 16, left: 3 }, { id: "c", name: "Front", price: 8, left: 0 }]} />);
    expect(screen.getByText("Standard, $11.00")).toBeTruthy();
    expect(screen.getByText("42 seats left")).toBeTruthy();
    expect(screen.getByText("Only 3 left")).toBeTruthy();
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect((screen.getByRole("radio", { name: /Front/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: /Premium/ }));
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("ConcessionComboRow steps within bounds and words the order", () => {
    const fn = vi.fn();
    render(<ConcessionComboRow name="Combo" contents={["Popcorn", "Drink"]} price={14.5} max={2} onQuantityChange={fn} />);
    expect(screen.getByText("Popcorn, Drink")).toBeTruthy();
    expect(screen.getByText("Not in order")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Remove one" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    expect(fn).toHaveBeenLastCalledWith(2);
    expect(screen.getByText("2 in order, $29.00")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Add one" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ConcessionComboRow stays controlled", () => {
    render(<ConcessionComboRow name="Combo" contents={["Popcorn"]} price={5} quantity={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Add one" }));
    expect(screen.getByText("1 in order, $5.00")).toBeTruthy();
  });
  it("AgeRatingNoteRow shows rating words and notes", () => {
    const { rerender } = render(<AgeRatingNoteRow film="Harbour" rating="12A" descriptor="Moderate threat" entry="Under 12s with an adult" />);
    expect(screen.getByText("Rated 12A")).toBeTruthy();
    expect(screen.getByText("Moderate threat")).toBeTruthy();
    expect(screen.getByText("Under 12s with an adult")).toBeTruthy();
    rerender(<AgeRatingNoteRow film="Pip" rating="U" />);
    expect(screen.getByText("Rated U")).toBeTruthy();
    expect(screen.queryByText("Moderate threat")).toBeNull();
  });
  it("AuditoriumRow words seats and lists facts", () => {
    const { rerender } = render(<AuditoriumRow name="Screen 4" seats={186} screen="18 m wide" sound="Surround" tags={["Recliners"]} />);
    expect(screen.getByText("186 seats")).toBeTruthy();
    expect(screen.getByText("18 m wide")).toBeTruthy();
    expect(screen.getByText("Recliners")).toBeTruthy();
    expect(screen.queryByText("Level")).toBeNull();
    rerender(<AuditoriumRow name="Screen 1" seats={1} />);
    expect(screen.getByText("1 seat")).toBeTruthy();
  });
  it("PointsEarnRow counts whole points and the balance", () => {
    const { rerender } = render(<PointsEarnRow spend={34.5} rate={2} bonus={20} balance={480} />);
    expect(screen.getByText("You earn 89 points")).toBeTruthy();
    expect(screen.getByText("69 points on $34.50 at 2 per $1, plus 20 points bonus")).toBeTruthy();
    expect(screen.getByText("Balance after: 569 points")).toBeTruthy();
    rerender(<PointsEarnRow spend={0} rate={2} />);
    expect(screen.getByText("No points on this order")).toBeTruthy();
    rerender(<PointsEarnRow spend={0.5} rate={2} />);
    expect(screen.getByText("You earn 1 point")).toBeTruthy();
  });
  it("TrailerStartNoteRow shows the times", () => {
    render(<TrailerStartNoteRow showtime="19:30" trailerMinutes={20} filmStarts="about 19:50" note="Doors open early" />);
    expect(screen.getByText("Listed 19:30")).toBeTruthy();
    expect(screen.getByText("Trailers and adverts about 20 minutes")).toBeTruthy();
    expect(screen.getByText("Film starts about 19:50")).toBeTruthy();
    expect(screen.getByText("Doors open early")).toBeTruthy();
  });
  it("AccessibleScreeningRow words each feature and spaces", () => {
    const { rerender } = render(<AccessibleScreeningRow film="Harbour" time="Sat 20:00" spaces={2} features={[{ label: "Captions", available: true }, { label: "Audio description", available: false }]} />);
    expect(screen.getByText("Available")).toBeTruthy();
    expect(screen.getByText("Not offered")).toBeTruthy();
    expect(screen.getByText("2 wheelchair spaces left")).toBeTruthy();
    rerender(<AccessibleScreeningRow film="H" time="t" spaces={1} features={[]} />);
    expect(screen.getByText("1 wheelchair space left")).toBeTruthy();
    rerender(<AccessibleScreeningRow film="H" time="t" spaces={0} features={[]} />);
    expect(screen.getByText("No wheelchair spaces left")).toBeTruthy();
  });
  it("GroupBookingDiscountRow applies at the threshold", () => {
    const { rerender } = render(<GroupBookingDiscountRow seats={5} minSeats={4} percent={15} price={10} />);
    expect(screen.getByText("Group discount applied, 15% off")).toBeTruthy();
    expect(screen.getByText("$8.50 per seat, $42.50 in total")).toBeTruthy();
    rerender(<GroupBookingDiscountRow seats={3} minSeats={4} percent={15} price={10} />);
    expect(screen.getByText("Add 1 more seat for 15% off")).toBeTruthy();
    expect(screen.getByText("$10.00 per seat, $30.00 in total")).toBeTruthy();
  });
  it("GiftCardBalanceRow words cover, shortfall and no total", () => {
    const { rerender } = render(<GiftCardBalanceRow card="Card ending 4821" balance={40} orderTotal={28.5} expires="Expires 31 Dec" />);
    expect(screen.getByText("Covers the order, $11.50 left on the card")).toBeTruthy();
    expect(screen.getByText("Expires 31 Dec")).toBeTruthy();
    rerender(<GiftCardBalanceRow card="c" balance={10} orderTotal={28.5} />);
    expect(screen.getByText("Does not cover the order, $18.50 still to pay")).toBeTruthy();
    rerender(<GiftCardBalanceRow card="c" balance={10} />);
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("ShowingStatusRow words each state and its button", () => {
    const book = vi.fn();
    const remind = vi.fn();
    const { rerender } = render(<ShowingStatusRow film="Harbour" state="now-showing" date="Thu 2 Oct" onBook={book} onRemind={remind} />);
    expect(screen.getByText("Now showing, until Thu 2 Oct")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(book).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Remind me" })).toBeNull();
    rerender(<ShowingStatusRow film="Meadow" state="coming-soon" date="Fri 10 Oct" onBook={book} onRemind={remind} />);
    expect(screen.getByText("Coming soon, opens Fri 10 Oct")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remind me" }));
    expect(remind).toHaveBeenCalledTimes(1);
  });
  it("ExchangeWindowRow words open, closing soon and closed", () => {
    const ex = vi.fn();
    const rf = vi.fn();
    const { rerender } = render(<ExchangeWindowRow showing="Harbour, Sat 20:00" minutesLeft={95} onExchange={ex} onRefund={rf} />);
    expect(screen.getByText("Open, 1 h 35 min left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Exchange" }));
    fireEvent.click(screen.getByRole("button", { name: "Refund" }));
    expect(ex).toHaveBeenCalledTimes(1);
    expect(rf).toHaveBeenCalledTimes(1);
    rerender(<ExchangeWindowRow showing="x" minutesLeft={20} onExchange={ex} />);
    expect(screen.getByText("Closing soon, 20 min left")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Refund" })).toBeNull();
    rerender(<ExchangeWindowRow showing="x" minutesLeft={120} />);
    expect(screen.getByText("Open, 2 h left")).toBeTruthy();
    rerender(<ExchangeWindowRow showing="x" minutesLeft={-1} onExchange={ex} />);
    expect(screen.getByText("Window closed")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
