import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArcheryrangeArmguardFittedRow } from "../src/components/archeryrange-armguard-fitted-row";
import { ArcheryrangeFingerTabSuppliedRow } from "../src/components/archeryrange-finger-tab-supplied-row";
import { ArcheryrangeBowStringInspectedRow } from "../src/components/archeryrange-bow-string-inspected-row";
import { ArcheryrangeArrowNocksCheckedRow } from "../src/components/archeryrange-arrow-nocks-checked-row";
import { ArcheryrangeTargetFacePinnedRow } from "../src/components/archeryrange-target-face-pinned-row";
import { ArcheryrangeShootingLineMarkedRow } from "../src/components/archeryrange-shooting-line-marked-row";
import { ArcheryrangeDistanceBoardSetRow } from "../src/components/archeryrange-distance-board-set-row";
import { ArcheryrangeRangeFlagRaisedRow } from "../src/components/archeryrange-range-flag-raised-row";
import { ArcheryrangeWhistleSignalExplainedRow } from "../src/components/archeryrange-whistle-signal-explained-row";
import { ArcheryrangeArrowsRetrievedRow } from "../src/components/archeryrange-arrows-retrieved-row";
import { ArcheryrangeBowRackReturnedRow } from "../src/components/archeryrange-bow-rack-returned-row";
import { ArcheryrangeMembershipCardShownRow } from "../src/components/archeryrange-membership-card-shown-row";

describe("archery club range lane desk", () => {
  it("ArcheryrangeArmguardFittedRow", () => {
    const { rerender } = render(<ArcheryrangeArmguardFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<ArcheryrangeArmguardFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("ArcheryrangeFingerTabSuppliedRow", () => {
    const { rerender } = render(<ArcheryrangeFingerTabSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<ArcheryrangeFingerTabSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("ArcheryrangeBowStringInspectedRow", () => {
    const { rerender } = render(<ArcheryrangeBowStringInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<ArcheryrangeBowStringInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("ArcheryrangeArrowNocksCheckedRow", () => {
    const { rerender } = render(<ArcheryrangeArrowNocksCheckedRow />);
    expect(screen.getByText("Nocks not checked")).toBeTruthy();
    rerender(<ArcheryrangeArrowNocksCheckedRow nocksChecked />);
    expect(screen.getByText("Nocks checked")).toBeTruthy();
  });
  it("ArcheryrangeTargetFacePinnedRow", () => {
    const { rerender } = render(<ArcheryrangeTargetFacePinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<ArcheryrangeTargetFacePinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("ArcheryrangeShootingLineMarkedRow", () => {
    const { rerender } = render(<ArcheryrangeShootingLineMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<ArcheryrangeShootingLineMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("ArcheryrangeDistanceBoardSetRow", () => {
    const { rerender } = render(<ArcheryrangeDistanceBoardSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<ArcheryrangeDistanceBoardSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("ArcheryrangeRangeFlagRaisedRow", () => {
    const { rerender } = render(<ArcheryrangeRangeFlagRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<ArcheryrangeRangeFlagRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("ArcheryrangeWhistleSignalExplainedRow", () => {
    const { rerender } = render(<ArcheryrangeWhistleSignalExplainedRow />);
    expect(screen.getByText("Not explained")).toBeTruthy();
    rerender(<ArcheryrangeWhistleSignalExplainedRow explained />);
    expect(screen.getByText("Explained")).toBeTruthy();
  });
  it("ArcheryrangeArrowsRetrievedRow", () => {
    const { rerender } = render(<ArcheryrangeArrowsRetrievedRow />);
    expect(screen.getByText("Not retrieved")).toBeTruthy();
    rerender(<ArcheryrangeArrowsRetrievedRow retrieved />);
    expect(screen.getByText("Retrieved")).toBeTruthy();
  });
  it("ArcheryrangeBowRackReturnedRow", () => {
    const { rerender } = render(<ArcheryrangeBowRackReturnedRow />);
    expect(screen.getByText("Not returned")).toBeTruthy();
    rerender(<ArcheryrangeBowRackReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("ArcheryrangeMembershipCardShownRow", () => {
    const { rerender } = render(<ArcheryrangeMembershipCardShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<ArcheryrangeMembershipCardShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
});
