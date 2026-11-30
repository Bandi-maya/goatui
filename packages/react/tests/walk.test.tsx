import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WalkRouteRow } from "../src/components/walk-route-row";
import { WalkAscentRow } from "../src/components/walk-ascent-row";
import { WalkGroupRow } from "../src/components/walk-group-row";
import { WalkKitRow } from "../src/components/walk-kit-row";
import { WalkMeetingRow } from "../src/components/walk-meeting-row";
import { WalkPaceRow } from "../src/components/walk-pace-row";
import { WalkHutRow } from "../src/components/walk-hut-row";
import { WalkStopRow } from "../src/components/walk-stop-row";
import { WalkWeatherRow } from "../src/components/walk-weather-row";
import { WalkLuggageRow } from "../src/components/walk-luggage-row";
import { WalkPriceRow } from "../src/components/walk-price-row";
import { WalkReportRow } from "../src/components/walk-report-row";

describe("walk family", () => {
  it("WalkRouteRow totals and writes out the picked section", () => {
    const fn = vi.fn();
    render(<WalkRouteRow route="Ridge" onSelectedChange={fn} sections={[{ id: "a", from: "Car park", to: "Hut", km: 5.5 }, { id: "b", from: "Hut", to: "Pass", km: 7 }]} />);
    expect(screen.getByText("12.5 km")).toBeTruthy();
    expect(screen.getByText("Pick a section")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Section 2, Hut to Pass, 7 km" }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Section 2 of 2, Hut to Pass, 7 km, 12.5 km so far")).toBeTruthy();
  });
  it("WalkAscentRow states the range", () => {
    render(<WalkAscentRow ascent={940} descent={1020} profile={[820, 1710, 980]} />);
    expect(screen.getByText("Up 940 m, down 1020 m")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Profile from 820 to 1710 metres");
    expect(screen.getByText("Highest point 1,710 m, lowest point 820 m")).toBeTruthy();
  });
  it("WalkGroupRow stops the party at the places left", () => {
    const fn = vi.fn();
    render(<WalkGroupRow guide="Ana" booked={10} maxGroup={12} perGuide={8} onPartyChange={fn} />);
    expect(screen.getByText("Group of 11 of 12, 1 place left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More walkers" }));
    expect(fn).toHaveBeenCalledWith(2);
    expect(screen.getByText("Group of 12 of 12, no places left")).toBeTruthy();
    expect((screen.getByRole("button", { name: "More walkers" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("WalkGroupRow reads Group full", () => {
    render(<WalkGroupRow guide="Tomas" booked={10} maxGroup={10} perGuide={8} />);
    expect(screen.getByText("Group full")).toBeTruthy();
  });
  it("WalkKitRow counts packed and required to go", () => {
    const fn = vi.fn();
    render(<WalkKitRow onPackedChange={fn} items={[{ id: "a", label: "Jacket", required: true }, { id: "b", label: "Torch" }]} />);
    expect(screen.getByText("0 of 2 packed, 1 required to go")).toBeTruthy();
    expect(screen.getByText("Not packed, Required")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(fn).toHaveBeenCalledWith("a", true);
    expect(screen.getByText("1 of 2 packed")).toBeTruthy();
  });
  it("WalkMeetingRow selects a transfer and words the fee", () => {
    const fn = vi.fn();
    render(<WalkMeetingRow meeting="Car park" time="08:00" onSelectedChange={fn} transfers={[{ id: "own", name: "Meet at the start", fee: 0 }, { id: "bus", name: "Minibus", detail: "Leaves 07:30", fee: 12 }]} />);
    expect(screen.getByText("Meet at Car park, 08:00")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("bus");
    expect(screen.getByText("$12.00, Leaves 07:30")).toBeTruthy();
  });
  it("WalkPaceRow words the grade", () => {
    render(<WalkPaceRow grade={3} label="Moderate" pace="About 3 km/h" hours="6 hours a day" />);
    expect(screen.getByText("Grade 3 of 5, Moderate")).toBeTruthy();
    expect(screen.getByText("About 3 km/h, 6 hours a day")).toBeTruthy();
  });
  it("WalkHutRow reserves and blocks full huts", () => {
    const fn = vi.fn();
    render(<WalkHutRow onReservedChange={fn} nights={[{ id: "a", night: "Night 1", name: "Lower hut", bedsLeft: 1 }, { id: "b", night: "Night 2", name: "Lodge", bedsLeft: 0 }]} />);
    expect(screen.getByText("0 of 2 nights reserved")).toBeTruthy();
    expect(screen.getByText("Only 1 bed left")).toBeTruthy();
    expect((screen.getAllByRole("button")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("button", { name: "Reserve bed" })[0]);
    expect(fn).toHaveBeenCalledWith("a", true);
    expect(screen.getByText("1 of 2 nights reserved")).toBeTruthy();
  });
  it("WalkStopRow words the kind", () => {
    render(<WalkStopRow stops={[{ id: "a", km: 3.2, place: "Spring", kind: "water" }, { id: "b", km: 8.5, place: "Terrace", kind: "meal", note: "Packed lunch" }]} />);
    expect(screen.getByText("Water refill")).toBeTruthy();
    expect(screen.getByText("Meal stop, Packed lunch")).toBeTruthy();
    expect(screen.getByText("8.5 km, Terrace")).toBeTruthy();
  });
  it("WalkWeatherRow words each call and shows the alternative only when called off", () => {
    const { rerender } = render(<WalkWeatherRow day="Sat" call="watch" instead="Valley walk" />);
    expect(screen.getByText("Call at the meeting point")).toBeTruthy();
    expect(screen.queryByText("Instead: Valley walk")).toBeNull();
    rerender(<WalkWeatherRow day="Sun" call="called-off" instead="Valley walk" />);
    expect(screen.getByText("Walk called off")).toBeTruthy();
    expect(screen.getByText("Instead: Valley walk")).toBeTruthy();
  });
  it("WalkLuggageRow selects an option", () => {
    const fn = vi.fn();
    render(<WalkLuggageRow onSelectedChange={fn} defaultSelected="own" options={[{ id: "own", name: "Carry your own bag", fee: 0 }, { id: "x", name: "Bag sent on", limit: "Up to 12 kg", fee: 35 }]} />);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("x");
    expect(screen.getByText("$35.00, Up to 12 kg")).toBeTruthy();
  });
  it("WalkPriceRow works the amounts due now", () => {
    const fn = vi.fn();
    render(<WalkPriceRow price={420} deposit={90} walkers={2} balanceDue="6 weeks before" onPlanChange={fn} />);
    expect(screen.getByText("Pay deposit, $180.00 now")).toBeTruthy();
    expect(screen.getByText("Balance $660.00, due 6 weeks before")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("full");
    expect(screen.getByText("Pay in full, $840.00 now")).toBeTruthy();
  });
  it("WalkReportRow rates the walk, className last", () => {
    const fn = vi.fn();
    const { container } = render(<WalkReportRow walk="Ridge" date="Sat" summary="Clear" className="mx-auto" onRatingChange={fn} stats={[{ label: "Distance walked", value: "17.4 km" }]} />);
    expect((container.firstChild as HTMLElement).className).toContain("mx-auto");
    expect(screen.getByText("Not rated yet")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[3]);
    expect(fn).toHaveBeenCalledWith(4);
    expect(screen.getByText("Rated 4 of 5")).toBeTruthy();
    expect(screen.getByText("17.4 km")).toBeTruthy();
  });
});
