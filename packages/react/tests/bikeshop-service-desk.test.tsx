import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BikeshopChainWearMeasuredRow } from "../src/components/bikeshop-chain-wear-measured-row";
import { BikeshopGearIndexingSetRow } from "../src/components/bikeshop-gear-indexing-set-row";
import { BikeshopHeadsetTightenedRow } from "../src/components/bikeshop-headset-tightened-row";
import { BikeshopSaddleHeightSetRow } from "../src/components/bikeshop-saddle-height-set-row";
import { BikeshopBarTapeWrappedRow } from "../src/components/bikeshop-bar-tape-wrapped-row";
import { BikeshopCablesReplacedRow } from "../src/components/bikeshop-cables-replaced-row";
import { BikeshopBottomBracketGreasedRow } from "../src/components/bikeshop-bottom-bracket-greased-row";
import { BikeshopThruAxleTorquedRow } from "../src/components/bikeshop-thru-axle-torqued-row";
import { BikeshopTestRideDoneRow } from "../src/components/bikeshop-test-ride-done-row";
import { BikeshopPartsOrderedRow } from "../src/components/bikeshop-parts-ordered-row";
import { BikeshopServiceTierChosenRow } from "../src/components/bikeshop-service-tier-chosen-row";
import { BikeshopWorkshopTicketClosedRow } from "../src/components/bikeshop-workshop-ticket-closed-row";

describe("bicycle shop service desk", () => {
  it("BikeshopChainWearMeasuredRow", () => {
    const { rerender } = render(<BikeshopChainWearMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<BikeshopChainWearMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("BikeshopGearIndexingSetRow", () => {
    const { rerender } = render(<BikeshopGearIndexingSetRow />);
    expect(screen.getByText("Not indexed")).toBeTruthy();
    rerender(<BikeshopGearIndexingSetRow indexed />);
    expect(screen.getByText("Indexed")).toBeTruthy();
  });
  it("BikeshopHeadsetTightenedRow", () => {
    const { rerender } = render(<BikeshopHeadsetTightenedRow />);
    expect(screen.getByText("Not tightened")).toBeTruthy();
    rerender(<BikeshopHeadsetTightenedRow tightened />);
    expect(screen.getByText("Tightened")).toBeTruthy();
  });
  it("BikeshopSaddleHeightSetRow", () => {
    const { rerender } = render(<BikeshopSaddleHeightSetRow />);
    expect(screen.getByText("Height not set")).toBeTruthy();
    rerender(<BikeshopSaddleHeightSetRow heightSet />);
    expect(screen.getByText("Height set")).toBeTruthy();
  });
  it("BikeshopBarTapeWrappedRow", () => {
    const { rerender } = render(<BikeshopBarTapeWrappedRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<BikeshopBarTapeWrappedRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("BikeshopCablesReplacedRow", () => {
    const { rerender } = render(<BikeshopCablesReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<BikeshopCablesReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("BikeshopBottomBracketGreasedRow", () => {
    const { rerender } = render(<BikeshopBottomBracketGreasedRow />);
    expect(screen.getByText("Not greased")).toBeTruthy();
    rerender(<BikeshopBottomBracketGreasedRow greased />);
    expect(screen.getByText("Greased")).toBeTruthy();
  });
  it("BikeshopThruAxleTorquedRow", () => {
    const { rerender } = render(<BikeshopThruAxleTorquedRow />);
    expect(screen.getByText("Not torqued")).toBeTruthy();
    rerender(<BikeshopThruAxleTorquedRow torqued />);
    expect(screen.getByText("Torqued")).toBeTruthy();
  });
  it("BikeshopTestRideDoneRow", () => {
    const { rerender } = render(<BikeshopTestRideDoneRow />);
    expect(screen.getByText("Ride not done")).toBeTruthy();
    rerender(<BikeshopTestRideDoneRow rideDone />);
    expect(screen.getByText("Ride done")).toBeTruthy();
  });
  it("BikeshopPartsOrderedRow", () => {
    const { rerender } = render(<BikeshopPartsOrderedRow />);
    expect(screen.getByText("Not ordered")).toBeTruthy();
    rerender(<BikeshopPartsOrderedRow ordered />);
    expect(screen.getByText("Ordered")).toBeTruthy();
  });
  it("BikeshopServiceTierChosenRow", () => {
    const { rerender } = render(<BikeshopServiceTierChosenRow />);
    expect(screen.getByText("Tier not chosen")).toBeTruthy();
    rerender(<BikeshopServiceTierChosenRow tierChosen />);
    expect(screen.getByText("Tier chosen")).toBeTruthy();
  });
  it("BikeshopWorkshopTicketClosedRow", () => {
    const { rerender } = render(<BikeshopWorkshopTicketClosedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<BikeshopWorkshopTicketClosedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
});
