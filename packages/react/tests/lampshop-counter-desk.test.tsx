import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LampshopBulbTypeMatchedRow } from "../src/components/lampshop-bulb-type-matched-row";
import { LampshopWattageLimitNotedRow } from "../src/components/lampshop-wattage-limit-noted-row";
import { LampshopShadeFittedRow } from "../src/components/lampshop-shade-fitted-row";
import { LampshopSwitchedOnAtCounterRow } from "../src/components/lampshop-switched-on-at-counter-row";
import { LampshopFlexInspectedRow } from "../src/components/lampshop-flex-inspected-row";
import { LampshopPlugFuseFittedRow } from "../src/components/lampshop-plug-fuse-fitted-row";
import { LampshopDimmerCompatibilityCheckedRow } from "../src/components/lampshop-dimmer-compatibility-checked-row";
import { LampshopBulbIncludedRow } from "../src/components/lampshop-bulb-included-row";
import { LampshopBoxPaddedRow } from "../src/components/lampshop-box-padded-row";
import { LampshopDisplayLampsDustedRow } from "../src/components/lampshop-display-lamps-dusted-row";
import { LampshopSpecSheetGivenRow } from "../src/components/lampshop-spec-sheet-given-row";
import { LampshopSpecialOrderPlacedRow } from "../src/components/lampshop-special-order-placed-row";

describe("lighting and lamp shop counter desk", () => {
  it("LampshopBulbTypeMatchedRow", () => {
    const { rerender } = render(<LampshopBulbTypeMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<LampshopBulbTypeMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("LampshopWattageLimitNotedRow", () => {
    const { rerender } = render(<LampshopWattageLimitNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<LampshopWattageLimitNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("LampshopShadeFittedRow", () => {
    const { rerender } = render(<LampshopShadeFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<LampshopShadeFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("LampshopSwitchedOnAtCounterRow", () => {
    const { rerender } = render(<LampshopSwitchedOnAtCounterRow />);
    expect(screen.getByText("Not switched on")).toBeTruthy();
    rerender(<LampshopSwitchedOnAtCounterRow switchedOn />);
    expect(screen.getByText("Switched on")).toBeTruthy();
  });
  it("LampshopFlexInspectedRow", () => {
    const { rerender } = render(<LampshopFlexInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<LampshopFlexInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("LampshopPlugFuseFittedRow", () => {
    const { rerender } = render(<LampshopPlugFuseFittedRow />);
    expect(screen.getByText("Fuse not fitted")).toBeTruthy();
    rerender(<LampshopPlugFuseFittedRow fuseFitted />);
    expect(screen.getByText("Fuse fitted")).toBeTruthy();
  });
  it("LampshopDimmerCompatibilityCheckedRow", () => {
    const { rerender } = render(<LampshopDimmerCompatibilityCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<LampshopDimmerCompatibilityCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("LampshopBulbIncludedRow", () => {
    const { rerender } = render(<LampshopBulbIncludedRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<LampshopBulbIncludedRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("LampshopBoxPaddedRow", () => {
    const { rerender } = render(<LampshopBoxPaddedRow />);
    expect(screen.getByText("Not padded")).toBeTruthy();
    rerender(<LampshopBoxPaddedRow padded />);
    expect(screen.getByText("Padded")).toBeTruthy();
  });
  it("LampshopDisplayLampsDustedRow", () => {
    const { rerender } = render(<LampshopDisplayLampsDustedRow />);
    expect(screen.getByText("Not dusted")).toBeTruthy();
    rerender(<LampshopDisplayLampsDustedRow dusted />);
    expect(screen.getByText("Dusted")).toBeTruthy();
  });
  it("LampshopSpecSheetGivenRow", () => {
    const { rerender } = render(<LampshopSpecSheetGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<LampshopSpecSheetGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("LampshopSpecialOrderPlacedRow", () => {
    const { rerender } = render(<LampshopSpecialOrderPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<LampshopSpecialOrderPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
});
