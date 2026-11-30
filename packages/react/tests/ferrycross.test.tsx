import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FerrySailingRow } from "../src/components/ferry-sailing-row";
import { FerryFareRow } from "../src/components/ferry-fare-row";
import { FerryCabinRow } from "../src/components/ferry-cabin-row";
import { FerryBoardingRow } from "../src/components/ferry-boarding-row";
import { FerryNoticeRow } from "../src/components/ferry-notice-row";
import { FerryBagRow } from "../src/components/ferry-bag-row";
import { FerryPetRow } from "../src/components/ferry-pet-row";
import { FerryReturnRow } from "../src/components/ferry-return-row";
import { FerryFoodRow } from "../src/components/ferry-food-row";
import { FerryPortRow } from "../src/components/ferry-port-row";
import { FerryAmendRow } from "../src/components/ferry-amend-row";
import { FerryRefRow } from "../src/components/ferry-ref-row";

describe("ferry crossing family", () => {
  it("FerrySailingRow picks a sailing and writes it out", () => {
    const fn = vi.fn();
    render(<FerrySailingRow from="A" to="B" onSelectedChange={fn} sailings={[{ id: "a", departs: "09:00", arrives: "11:10", duration: "2 h 10 min" }, { id: "b", departs: "14:30", arrives: "16:45", duration: "2 h 15 min" }]} />);
    expect(screen.getByText("Pick a sailing")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Sailing 2 of 2, 14:30 to 16:45, 2 h 15 min")).toBeTruthy();
  });
  it("FerryFareRow totals passengers and vehicle", () => {
    const fn = vi.fn();
    render(<FerryFareRow adultFare={34} childFare={17} defaultVehicle="car" onFareChange={fn} vehicles={[{ id: "foot", name: "Foot", fare: 0 }, { id: "car", name: "Car", fare: 84 }]} />);
    expect(screen.getByText("1 adult, Car, $118.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More children" }));
    expect(fn).toHaveBeenCalledWith(1, 1, "car");
    expect(screen.getByText("1 adult, 1 child, Car, $135.00")).toBeTruthy();
  });
  it("FerryCabinRow disables taken cabins and writes the pick", () => {
    render(<FerryCabinRow deck="Deck 4" options={[{ id: "a", label: "4010", beds: 2, taken: true }, { id: "b", label: "4012", beds: 2 }]} />);
    expect((screen.getByRole("button", { name: /4010/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: /4012/ }));
    expect(screen.getByText("Cabin 4012, 2 beds, Deck 4")).toBeTruthy();
  });
  it("FerryBoardingRow switches checked in", () => {
    const fn = vi.fn();
    render(<FerryBoardingRow checkInCloses="13:45" footCloses="14:10" onCheckedInChange={fn} />);
    expect(screen.getByText("Not checked in, closes 13:45")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("FerryNoticeRow writes the level and the choice", () => {
    const fn = vi.fn();
    render(<FerryNoticeRow level="delay" headline="Delayed" onChosenChange={fn} choices={[{ id: "k", label: "Keep" }, { id: "r", label: "Refund" }]} />);
    expect(screen.getByText("Delay")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Refund" }));
    expect(fn).toHaveBeenCalledWith("r");
    expect(screen.getByText("You chose: Refund")).toBeTruthy();
  });
  it("FerryBagRow stops at the most allowed", () => {
    render(<FerryBagRow items={[{ id: "b", name: "Bicycle", fee: 8, max: 2, count: 1 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "More Bicycle" }));
    expect((screen.getByRole("button", { name: "More Bicycle" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Bicycle x2, $16.00")).toBeTruthy();
  });
  it("FerryPetRow counts missing documents", () => {
    render(<FerryPetRow where="Kennels" fee={12} docs={[{ id: "a", label: "Passport", received: true }, { id: "b", label: "Chip", received: false }]} />);
    expect(screen.getByText("1 pet, $12.00, 1 document missing")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Fewer pets" }));
    expect(screen.getByText("No pets")).toBeTruthy();
  });
  it("FerryReturnRow defaults to one way and picks a return", () => {
    const fn = vi.fn();
    render(<FerryReturnRow onSelectedChange={fn} options={[{ id: "r", date: "21 Oct", departs: "16:30", fare: 48 }]} />);
    expect(screen.getByText("One way", { selector: "p" })).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("r");
    expect(screen.getByText("Return 21 Oct, 16:30, $48.00")).toBeTruthy();
  });
  it("FerryFoodRow totals what is added", () => {
    render(<FerryFoodRow items={[{ id: "a", name: "Roll", price: 6.5 }, { id: "b", name: "Pasty", price: 5 }]} />);
    expect(screen.getByText("Nothing pre-ordered")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    fireEvent.click(screen.getAllByRole("checkbox")[1]);
    expect(screen.getByText("2 items, $11.50")).toBeTruthy();
  });
  it("FerryPortRow opens the onward list", () => {
    render(<FerryPortRow port="Mara" arrives="16:45" onward={[{ id: "a", mode: "Bus 12", note: "Stop B" }]} />);
    const b = screen.getByRole("button", { name: /Onward options, 1/ });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
  });
  it("FerryAmendRow asks before cancelling", () => {
    const fn = vi.fn();
    render(<FerryAmendRow changeFee={10} refund={62} onCancel={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel booking" }));
    expect(screen.getByText("Cancel and refund $62.00?")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm cancel" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("Booking cancelled, refund $62.00")).toBeTruthy();
  });
  it("FerryRefRow shows the status and copies", () => {
    const fn = vi.fn();
    render(<FerryRefRow reference="MR48K2" status="on-hold" onCopyRef={fn} />);
    expect(screen.getByText("On hold")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(fn).toHaveBeenCalledWith("MR48K2");
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });
  it("FerryAmendRow calls the change handler", () => {
    const fn = vi.fn();
    render(<FerryAmendRow changeFee={0} refund={10} onChangeSailing={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Change sailing, no fee" }));
    expect(fn).toHaveBeenCalled();
  });
});
