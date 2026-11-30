import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PackTentSizeRow } from "../src/components/pack-tent-size-row";
import { PackSleepingBagRatingRow } from "../src/components/pack-sleeping-bag-rating-row";
import { PackStoveFuelRow } from "../src/components/pack-stove-fuel-row";
import { PackReturnConditionRow } from "../src/components/pack-return-condition-row";
import { PackLanternHoursRow } from "../src/components/pack-lantern-hours-row";
import { PackCoolerCapacityRow } from "../src/components/pack-cooler-capacity-row";
import { PackLateReturnRow } from "../src/components/pack-late-return-row";
import { PackTentPegsCountedRow } from "../src/components/pack-tent-pegs-counted-row";
import { PackGroundSheetRow } from "../src/components/pack-ground-sheet-row";
import { PackStoveTestedRow } from "../src/components/pack-stove-tested-row";
import { PackIdCheckedRow } from "../src/components/pack-id-checked-row";
import { PackSafetyBriefingRow } from "../src/components/pack-safety-briefing-row";

describe("vet clinic visit", () => {
  it("PackTentSizeRow", () => {
    const { rerender } = render(<PackTentSizeRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PackTentSizeRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PackSleepingBagRatingRow", () => {
    const { rerender } = render(<PackSleepingBagRatingRow />);
    expect(screen.getByText("Not ready")).toBeTruthy();
    rerender(<PackSleepingBagRatingRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("PackStoveFuelRow", () => {
    const { rerender } = render(<PackStoveFuelRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<PackStoveFuelRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("PackReturnConditionRow", () => {
    const { rerender } = render(<PackReturnConditionRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PackReturnConditionRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PackLanternHoursRow", () => {
    const { rerender } = render(<PackLanternHoursRow />);
    expect(screen.getByText("Not charged")).toBeTruthy();
    rerender(<PackLanternHoursRow charged />);
    expect(screen.getByText("Charged")).toBeTruthy();
  });
  it("PackCoolerCapacityRow", () => {
    const { rerender } = render(<PackCoolerCapacityRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<PackCoolerCapacityRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("PackLateReturnRow", () => {
    const { rerender } = render(<PackLateReturnRow />);
    expect(screen.getByText("Due")).toBeTruthy();
    rerender(<PackLateReturnRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("PackTentPegsCountedRow", () => {
    const { rerender } = render(<PackTentPegsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<PackTentPegsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("PackGroundSheetRow", () => {
    const { rerender } = render(<PackGroundSheetRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<PackGroundSheetRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("PackStoveTestedRow", () => {
    const { rerender } = render(<PackStoveTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<PackStoveTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("PackIdCheckedRow", () => {
    const { rerender } = render(<PackIdCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PackIdCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PackSafetyBriefingRow", () => {
    const { rerender } = render(<PackSafetyBriefingRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<PackSafetyBriefingRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
