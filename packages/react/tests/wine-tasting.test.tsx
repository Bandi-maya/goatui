import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { FlightOfTastingsRow } from "../src/components/flight-of-tastings-row";
import { TastingNotesCardRow } from "../src/components/tasting-notes-card-row";
import { SommelierHostRow } from "../src/components/sommelier-host-row";
import { GlassCountPourSizeRow } from "../src/components/glass-count-pour-size-row";
import { SeatingTimeRow } from "../src/components/seating-time-row";
import { BottlePurchaseAfterTastingRow } from "../src/components/bottle-purchase-after-tasting-row";
import { DesignatedDriverRow } from "../src/components/designated-driver-row";
import { AgeCheckAtDoorRow } from "../src/components/age-check-at-door-row";
import { CheeseBoardAddOnRow } from "../src/components/cheese-board-add-on-row";
import { LateEntryCutoffNoteRow } from "../src/components/late-entry-cutoff-note-row";
import { TastingCardScoringRow } from "../src/components/tasting-card-scoring-row";
import { WaterStationNoteRow } from "../src/components/water-station-note-row";

describe("wine tasting", () => {
  it("flight select", () => {
    const fn = vi.fn();
    render(<FlightOfTastingsRow onSelectedChange={fn} />);
    expect(screen.getByText("$28")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("notes card", () => {
    render(<TastingNotesCardRow vintage="2019" wine="Reserve Merlot" />);
    expect(screen.getByText("2019")).toBeTruthy();
    expect(screen.getByText("Reserve Merlot")).toBeTruthy();
  });
  it("host state", () => {
    const { rerender } = render(<SommelierHostRow />);
    expect(screen.getByText("Hosting")).toBeTruthy();
    rerender(<SommelierHostRow hosting={false} />);
    expect(screen.getByText("Off tonight")).toBeTruthy();
  });
  it("glass stepper", () => {
    const fn = vi.fn();
    render(<GlassCountPourSizeRow count={1} onCountChange={fn} />);
    expect(screen.getByText("1 glass")).toBeTruthy();
    expect((screen.getByLabelText("Fewer glasses") as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText("More glasses"));
    expect(fn).toHaveBeenCalledWith(2);
    expect(screen.getByText("2 glasses")).toBeTruthy();
  });
  it("seating open or full", () => {
    const fn = vi.fn();
    const { rerender } = render(<SeatingTimeRow onChoose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<SeatingTimeRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("bottle add", () => {
    const fn = vi.fn();
    render(<BottlePurchaseAfterTastingRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("driver named", () => {
    const { rerender } = render(<DesignatedDriverRow />);
    expect(screen.getByText("Named")).toBeTruthy();
    rerender(<DesignatedDriverRow named={false} />);
    expect(screen.getByText("Not named")).toBeTruthy();
  });
  it("age check", () => {
    const { rerender } = render(<AgeCheckAtDoorRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<AgeCheckAtDoorRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("cheese board add", () => {
    const fn = vi.fn();
    render(<CheeseBoardAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("late entry", () => {
    const { rerender } = render(<LateEntryCutoffNoteRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<LateEntryCutoffNoteRow passed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("scoring", () => {
    const fn = vi.fn();
    render(<TastingCardScoringRow onScoreChange={fn} />);
    expect(screen.getByText("Not scored")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("4 out of 5"));
    expect(fn).toHaveBeenCalledWith(4);
    expect(screen.getByText("Scored 4 out of 5")).toBeTruthy();
    expect(screen.getByLabelText("4 out of 5").getAttribute("aria-pressed")).toBe("true");
  });
  it("water station", () => {
    const { rerender } = render(<WaterStationNoteRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<WaterStationNoteRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
});
