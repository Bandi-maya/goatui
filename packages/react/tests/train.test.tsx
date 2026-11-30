import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TrainTimesRow } from "../src/components/train-times-row";
import { TrainChangesRow } from "../src/components/train-changes-row";
import { SeatCoachRow } from "../src/components/seat-coach-row";
import { FareTypeRow } from "../src/components/fare-type-row";
import { RailcardDiscountRow } from "../src/components/railcard-discount-row";
import { CarriagePreferenceRow } from "../src/components/carriage-preference-row";
import { PlatformAnnouncedRow } from "../src/components/platform-announced-row";
import { TrainDelayStatusRow } from "../src/components/train-delay-status-row";
import { BikeSpaceRow } from "../src/components/bike-space-row";
import { SeasonTicketRow } from "../src/components/season-ticket-row";
import { TicketDeliveryRow } from "../src/components/ticket-delivery-row";
import { GroupSaveRow } from "../src/components/group-save-row";
import { SeatKind } from "../src/components/seat-coach-row";
void (null as unknown as SeatKind);

const fares = [{ id: "flex", name: "Flexible", price: 78, terms: "Change before departure" }, { id: "adv", name: "Advance", price: 34, terms: "Fixed train" }];

describe("train family", () => {
  it("TrainTimesRow shows times and next day", () => {
    render(<TrainTimesRow departs="22:40" arrives="00:55" from="A" to="B" duration="2 h 15 min" nextDay />);
    expect(screen.getByText("Arrives next day")).toBeTruthy();
    expect(screen.getByText("Departs 22:40 from A, arrives 00:55 at B")).toBeTruthy();
  });
  it("TrainChangesRow words direct, changes and short change", () => {
    const { rerender } = render(<TrainChangesRow changes={[]} />);
    expect(screen.getByText("Direct, no changes")).toBeTruthy();
    rerender(<TrainChangesRow changes={[{ station: "Midford", waitMinutes: 4 }, { station: "East", waitMinutes: 20 }]} />);
    expect(screen.getByText("2 changes")).toBeTruthy();
    expect(screen.getAllByText(", Short change").length).toBe(1);
  });
  it("SeatCoachRow words reserved and not", () => {
    const { rerender } = render(<SeatCoachRow coach="C" seat="42" kind="window" reserved />);
    expect(screen.getByText("Coach C, seat 42")).toBeTruthy();
    expect(screen.getByText("Window seat")).toBeTruthy();
    rerender(<SeatCoachRow coach="C" reserved={false} />);
    expect(screen.getByText("No seat reserved")).toBeTruthy();
  });
  it("FareTypeRow selects and words the difference", () => {
    const fn = vi.fn();
    render(<FareTypeRow fares={fares} defaultSelected="adv" onSelectedChange={fn} />);
    expect(screen.getByText("$44.00 more than the lowest")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(fn).toHaveBeenCalledWith("flex");
    expect(screen.getAllByRole("radio")[0].getAttribute("aria-checked")).toBe("true");
  });
  it("RailcardDiscountRow computes the discount", () => {
    const fn = vi.fn();
    render(<RailcardDiscountRow card="Card" percent={30} fare={60} onCheckedChange={fn} />);
    expect(screen.getByText("No railcard, fare $60.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Railcard applied, $18.00 off, fare $42.00")).toBeTruthy();
  });
  it("CarriagePreferenceRow toggles and disables unoffered", () => {
    const fn = vi.fn();
    render(<CarriagePreferenceRow onQuietChange={fn} tableOffered={false} />);
    const [q, t] = screen.getAllByRole("switch");
    fireEvent.click(q);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Quiet carriage preferred")).toBeTruthy();
    expect((t as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Not on this train")).toBeTruthy();
  });
  it("PlatformAnnouncedRow words announced and not", () => {
    const { rerender } = render(<PlatformAnnouncedRow station="N" />);
    expect(screen.getByText("Platform not announced yet")).toBeTruthy();
    rerender(<PlatformAnnouncedRow station="N" platform="4" announced="09:12" />);
    expect(screen.getByText("Platform 4, announced 09:12")).toBeTruthy();
  });
  it("TrainDelayStatusRow words each status", () => {
    const { rerender } = render(<TrainDelayStatusRow train="T" status="delayed" scheduled="11:45" expected="12:05" />);
    expect(screen.getByText("Delayed")).toBeTruthy();
    expect(screen.getByText("Scheduled arrival 11:45, expected 12:05")).toBeTruthy();
    rerender(<TrainDelayStatusRow train="T" status="cancelled" scheduled="11:45" />);
    expect(screen.getByText("Cancelled")).toBeTruthy();
    expect(screen.queryByText(/Scheduled arrival/)).toBeNull();
  });
  it("BikeSpaceRow reserves and disables at none", () => {
    const fn = vi.fn();
    const { rerender } = render(<BikeSpaceRow key="a" left={1} fee={0} onReservedChange={fn} />);
    expect(screen.getByText("Only 1 space left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Space reserved")).toBeTruthy();
    rerender(<BikeSpaceRow key="b" left={0} fee={5} />);
    expect(screen.getByText("No spaces left")).toBeTruthy();
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });
  it("SeasonTicketRow works the price per day", () => {
    const fn = vi.fn();
    render(<SeasonTicketRow lengths={[{ id: "w", label: "Weekly", price: 70, days: 7 }, { id: "m", label: "Monthly", price: 300, days: 30 }]} defaultSelected="w" onSelectedChange={fn} />);
    expect(screen.getByText("$10.00 per day over 7 days")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("m");
  });
  it("TicketDeliveryRow selects an option and words the fee", () => {
    const fn = vi.fn();
    render(<TicketDeliveryRow options={[{ id: "m", name: "Mobile ticket", fee: 0, note: "On your phone" }, { id: "p", name: "Posted", fee: 3.5 }]} defaultSelected="m" onSelectedChange={fn} />);
    expect(screen.getByText("No fee, On your phone")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("p");
    expect(screen.getByText("$3.50")).toBeTruthy();
  });
  it("GroupSaveRow words the saving or the gap", () => {
    const { rerender } = render(<GroupSaveRow travellers={4} minTravellers={3} percent={20} fare={30} />);
    expect(screen.getByText("Group save applied, you save $24.00")).toBeTruthy();
    rerender(<GroupSaveRow travellers={2} minTravellers={3} percent={20} fare={30} />);
    expect(screen.getByText("Add 1 more traveller to save 20%")).toBeTruthy();
  });
  it("keeps className last", () => {
    const { container } = render(<GroupSaveRow travellers={1} minTravellers={3} percent={20} fare={30} className="mx-auto" />);
    expect((container.firstChild as HTMLElement).className).toContain("mx-auto");
  });
});
