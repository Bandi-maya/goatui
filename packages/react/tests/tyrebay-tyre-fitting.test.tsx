import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TyrebayWheelNutsTorquedRow } from "../src/components/tyrebay-wheel-nuts-torqued-row";
import { TyrebayWheelBalancedRow } from "../src/components/tyrebay-wheel-balanced-row";
import { TyrebayValveCapFittedRow } from "../src/components/tyrebay-valve-cap-fitted-row";
import { TyrebayTyreMountedRow } from "../src/components/tyrebay-tyre-mounted-row";
import { TyrebayOldTyreRemovedRow } from "../src/components/tyrebay-old-tyre-removed-row";
import { TyrebayLockNutKeyReturnedRow } from "../src/components/tyrebay-lock-nut-key-returned-row";
import { TyrebayAlignmentCheckedRow } from "../src/components/tyrebay-alignment-checked-row";
import { TyrebayWeightsAttachedRow } from "../src/components/tyrebay-weights-attached-row";
import { TyrebayVehicleLoweredRow } from "../src/components/tyrebay-vehicle-lowered-row";
import { TyrebayRetorqueReminderSetRow } from "../src/components/tyrebay-retorque-reminder-set-row";
import { TyrebayFittingInvoicePrintedRow } from "../src/components/tyrebay-fitting-invoice-printed-row";
import { TyrebayTyreLabelAppliedRow } from "../src/components/tyrebay-tyre-label-applied-row";

describe("tyre fitting bay desk", () => {
  it("TyrebayWheelNutsTorquedRow", () => {
    const { rerender } = render(<TyrebayWheelNutsTorquedRow />);
    expect(screen.getByText("Not torqued")).toBeTruthy();
    rerender(<TyrebayWheelNutsTorquedRow torqued />);
    expect(screen.getByText("Torqued")).toBeTruthy();
  });
  it("TyrebayWheelBalancedRow", () => {
    const { rerender } = render(<TyrebayWheelBalancedRow />);
    expect(screen.getByText("Not balanced")).toBeTruthy();
    rerender(<TyrebayWheelBalancedRow balanced />);
    expect(screen.getByText("Balanced")).toBeTruthy();
  });
  it("TyrebayValveCapFittedRow", () => {
    const { rerender } = render(<TyrebayValveCapFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<TyrebayValveCapFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("TyrebayTyreMountedRow", () => {
    const { rerender } = render(<TyrebayTyreMountedRow />);
    expect(screen.getByText("Not mounted")).toBeTruthy();
    rerender(<TyrebayTyreMountedRow mounted />);
    expect(screen.getByText("Mounted")).toBeTruthy();
  });
  it("TyrebayOldTyreRemovedRow", () => {
    const { rerender } = render(<TyrebayOldTyreRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<TyrebayOldTyreRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("TyrebayLockNutKeyReturnedRow", () => {
    const { rerender } = render(<TyrebayLockNutKeyReturnedRow />);
    expect(screen.getByText("Not returned")).toBeTruthy();
    rerender(<TyrebayLockNutKeyReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("TyrebayAlignmentCheckedRow", () => {
    const { rerender } = render(<TyrebayAlignmentCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<TyrebayAlignmentCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("TyrebayWeightsAttachedRow", () => {
    const { rerender } = render(<TyrebayWeightsAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<TyrebayWeightsAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("TyrebayVehicleLoweredRow", () => {
    const { rerender } = render(<TyrebayVehicleLoweredRow />);
    expect(screen.getByText("Not lowered")).toBeTruthy();
    rerender(<TyrebayVehicleLoweredRow lowered />);
    expect(screen.getByText("Lowered")).toBeTruthy();
  });
  it("TyrebayRetorqueReminderSetRow", () => {
    const { rerender } = render(<TyrebayRetorqueReminderSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<TyrebayRetorqueReminderSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("TyrebayFittingInvoicePrintedRow", () => {
    const { rerender } = render(<TyrebayFittingInvoicePrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<TyrebayFittingInvoicePrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("TyrebayTyreLabelAppliedRow", () => {
    const { rerender } = render(<TyrebayTyreLabelAppliedRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<TyrebayTyreLabelAppliedRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
});
