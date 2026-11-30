import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DiveSiteRow } from "../src/components/dive-site-row";
import { DiveCertRow } from "../src/components/dive-cert-row";
import { DiveGearRow } from "../src/components/dive-gear-row";
import { DiveBoatRow } from "../src/components/dive-boat-row";
import { DiveTankRow } from "../src/components/dive-tank-row";
import { DiveLogRow } from "../src/components/dive-log-row";
import { DiveConditionsRow } from "../src/components/dive-conditions-row";
import { DiveGuideRow } from "../src/components/dive-guide-row";
import { DiveMedicalRow } from "../src/components/dive-medical-row";
import { DivePriceRow } from "../src/components/dive-price-row";
import { DivePhotoRow } from "../src/components/dive-photo-row";
import { DiveReportRow } from "../src/components/dive-report-row";

describe("dive family", () => {
  it("DiveSiteRow flags a site deeper than the listed depth", () => {
    render(<DiveSiteRow site="Wall" depth={34} certDepth={30} />);
    expect(screen.getByText("Site depth 34 m, your level lists 30 m, Deeper than your listed depth")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Site depth 34 metres, certification lists 30 metres");
  });
  it("DiveCertRow selects a level and writes it out", () => {
    const fn = vi.fn();
    render(<DiveCertRow onSelectedChange={fn} lastDive="2 weeks ago" levels={[{ id: "a", name: "Open Water", agency: "FDF" }, { id: "b", name: "Advanced", agency: "FDF" }]} />);
    expect(screen.getByText("No level chosen")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Advanced/ }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Advanced, last dive 2 weeks ago")).toBeTruthy();
  });
  it("DiveGearRow asks for a size and totals the fees", () => {
    const fn = vi.fn();
    render(<DiveGearRow onGearChange={fn} items={[{ id: "s", name: "Wetsuit", sizes: ["S", "M"], fee: 12 }, { id: "f", name: "Fins", sizes: ["M"], fee: 6 }]} />);
    expect(screen.getByText("Nothing hired")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: /Wetsuit/ }));
    expect(screen.getByText("Pick a size")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "M" }));
    expect(fn).toHaveBeenLastCalledWith("s", true, "M");
    expect(screen.getByText("1 item hired, $12.00")).toBeTruthy();
  });
  it("DiveBoatRow toggles the briefing note", () => {
    const fn = vi.fn();
    render(<DiveBoatRow boat="Tern" departs="08:30" dock="Pier 3" briefing="07:30" onNotedChange={fn} />);
    expect(screen.getByText("Briefing not noted")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Briefing noted for 07:30")).toBeTruthy();
  });
  it("DiveTankRow picks a tank and stops the weights at the limits", () => {
    const fn = vi.fn();
    render(<DiveTankRow onWeightChange={fn} maxWeight={5} defaultWeight={4} tanks={[{ id: "a", name: "Air", fee: 0 }, { id: "b", name: "Nitrox", fee: 9 }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /Nitrox/ }));
    fireEvent.click(screen.getByRole("button", { name: "More weight" }));
    expect(fn).toHaveBeenCalledWith(5);
    expect((screen.getByRole("button", { name: "More weight" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Nitrox, weights 5 kg")).toBeTruthy();
  });
  it("DiveLogRow counts the dives and finds the deepest", () => {
    render(<DiveLogRow before={10} entries={[{ id: "a", date: "1 Oct", site: "Wall", depth: 18, minutes: 40, signed: true }, { id: "b", date: "2 Oct", site: "Wreck", depth: 24, minutes: 35 }]} />);
    expect(screen.getByText("12 dives logged, deepest 24 m in these")).toBeTruthy();
    expect(screen.getByText("Signed")).toBeTruthy();
    expect(screen.getByText("Not signed")).toBeTruthy();
  });
  it("DiveConditionsRow writes the call in words", () => {
    render(<DiveConditionsRow visibility={8} call="cancelled" reason="Operator call" />);
    expect(screen.getByText("Visibility 8 m")).toBeTruthy();
    expect(screen.getByText("Trip cancelled")).toBeTruthy();
  });
  it("DiveGuideRow works out the ratio and the limit", () => {
    render(<DiveGuideRow divers={7} guides={1} maxPerGuide={6} />);
    expect(screen.getByText("7 divers, 1 guide, 1 to 7")).toBeTruthy();
    expect(screen.getByText("Operator limit 1 to 6, Over the operator limit")).toBeTruthy();
  });
  it("DiveMedicalRow shows the status and opens the form", () => {
    const fn = vi.fn();
    render(<DiveMedicalRow status="in-progress" done={3} total={5} onOpen={fn} />);
    expect(screen.getByText("3 of 5 sections")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Continue form" }));
    expect(fn).toHaveBeenCalled();
  });
  it("DiveMedicalRow hides the button once submitted", () => {
    render(<DiveMedicalRow status="submitted" />);
    expect(screen.getByText("Submitted")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("DivePriceRow totals and states the deposit", () => {
    render(<DivePriceRow lines={[{ label: "Dives", amount: 96 }, { label: "Gear", amount: 18 }]} deposit={30} depositPaid={false} balanceDue="On the boat" />);
    expect(screen.getByText("$114.00")).toBeTruthy();
    expect(screen.getByText("Deposit due now, $30.00")).toBeTruthy();
    expect(screen.getByText("Balance $84.00, On the boat")).toBeTruthy();
  });
  it("DivePhotoRow selects a package", () => {
    const fn = vi.fn();
    render(<DivePhotoRow onSelectedChange={fn} packages={[{ id: "n", name: "No photos", includes: "None", price: 0 }, { id: "p", name: "30 photos", includes: "Edited", price: 25 }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /30 photos/ }));
    expect(fn).toHaveBeenCalledWith("p");
    expect(screen.getByText("Selected")).toBeTruthy();
  });
  it("DiveReportRow adds the trip to the log", () => {
    const fn = vi.fn();
    render(<DiveReportRow trip="Reef day" date="13 Oct" onAddedChange={fn} stops={[{ id: "a", site: "Wall", depth: 18, minutes: 44, visibility: 14 }]} />);
    expect(screen.getByText("Not in your log")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add to my log" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Added to your log")).toBeTruthy();
  });
});
