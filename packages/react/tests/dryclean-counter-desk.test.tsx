import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DrycleanSolventLevelCheckedRow } from "../src/components/dryclean-solvent-level-checked-row";
import { DrycleanFilterChangedRow } from "../src/components/dryclean-filter-changed-row";
import { DrycleanFinishingTunnelRunRow } from "../src/components/dryclean-finishing-tunnel-run-row";
import { DrycleanItemCountMatchedRow } from "../src/components/dryclean-item-count-matched-row";
import { DrycleanPlasticCoverFittedRow } from "../src/components/dryclean-plastic-cover-fitted-row";
import { DrycleanRackSlotAssignedRow } from "../src/components/dryclean-rack-slot-assigned-row";
import { DrycleanPriceListShownRow } from "../src/components/dryclean-price-list-shown-row";
import { DrycleanLoyaltyStampAddedRow } from "../src/components/dryclean-loyalty-stamp-added-row";
import { DrycleanDeliveryRoundLoadedRow } from "../src/components/dryclean-delivery-round-loaded-row";
import { DrycleanDamageNoteSignedRow } from "../src/components/dryclean-damage-note-signed-row";
import { DrycleanSteamerWaterRefilledRow } from "../src/components/dryclean-steamer-water-refilled-row";
import { DrycleanCashUpDoneRow } from "../src/components/dryclean-cash-up-done-row";

describe("dry cleaning shop counter desk", () => {
  it("DrycleanSolventLevelCheckedRow", () => {
    const { rerender } = render(<DrycleanSolventLevelCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<DrycleanSolventLevelCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("DrycleanFilterChangedRow", () => {
    const { rerender } = render(<DrycleanFilterChangedRow />);
    expect(screen.getByText("Not changed")).toBeTruthy();
    rerender(<DrycleanFilterChangedRow changed />);
    expect(screen.getByText("Changed")).toBeTruthy();
  });
  it("DrycleanFinishingTunnelRunRow", () => {
    const { rerender } = render(<DrycleanFinishingTunnelRunRow />);
    expect(screen.getByText("Tunnel not run")).toBeTruthy();
    rerender(<DrycleanFinishingTunnelRunRow tunnelRun />);
    expect(screen.getByText("Tunnel run")).toBeTruthy();
  });
  it("DrycleanItemCountMatchedRow", () => {
    const { rerender } = render(<DrycleanItemCountMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<DrycleanItemCountMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("DrycleanPlasticCoverFittedRow", () => {
    const { rerender } = render(<DrycleanPlasticCoverFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<DrycleanPlasticCoverFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("DrycleanRackSlotAssignedRow", () => {
    const { rerender } = render(<DrycleanRackSlotAssignedRow />);
    expect(screen.getByText("Not assigned")).toBeTruthy();
    rerender(<DrycleanRackSlotAssignedRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
  it("DrycleanPriceListShownRow", () => {
    const { rerender } = render(<DrycleanPriceListShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<DrycleanPriceListShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("DrycleanLoyaltyStampAddedRow", () => {
    const { rerender } = render(<DrycleanLoyaltyStampAddedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<DrycleanLoyaltyStampAddedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
  it("DrycleanDeliveryRoundLoadedRow", () => {
    const { rerender } = render(<DrycleanDeliveryRoundLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<DrycleanDeliveryRoundLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("DrycleanDamageNoteSignedRow", () => {
    const { rerender } = render(<DrycleanDamageNoteSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<DrycleanDamageNoteSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("DrycleanSteamerWaterRefilledRow", () => {
    const { rerender } = render(<DrycleanSteamerWaterRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<DrycleanSteamerWaterRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
  it("DrycleanCashUpDoneRow", () => {
    const { rerender } = render(<DrycleanCashUpDoneRow />);
    expect(screen.getByText("Not cashed up")).toBeTruthy();
    rerender(<DrycleanCashUpDoneRow cashedUp />);
    expect(screen.getByText("Cashed up")).toBeTruthy();
  });
});
