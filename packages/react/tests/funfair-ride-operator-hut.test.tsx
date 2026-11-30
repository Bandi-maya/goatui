import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FunfairLapBarLockedRow } from "../src/components/funfair-lap-bar-locked-row";
import { FunfairLooseItemsStowedRow } from "../src/components/funfair-loose-items-stowed-row";
import { FunfairTokensCollectedRow } from "../src/components/funfair-tokens-collected-row";
import { FunfairPlatformGateClosedRow } from "../src/components/funfair-platform-gate-closed-row";
import { FunfairRiderCountTalliedRow } from "../src/components/funfair-rider-count-tallied-row";
import { FunfairTestRunCompletedRow } from "../src/components/funfair-test-run-completed-row";
import { FunfairRideDispatchedRow } from "../src/components/funfair-ride-dispatched-row";
import { FunfairQueueRailResetRow } from "../src/components/funfair-queue-rail-reset-row";
import { FunfairFloorSweptRow } from "../src/components/funfair-floor-swept-row";
import { FunfairMusicVolumeLoweredRow } from "../src/components/funfair-music-volume-lowered-row";
import { FunfairInspectionStickerCheckedRow } from "../src/components/funfair-inspection-sticker-checked-row";
import { FunfairRideLogInitialledRow } from "../src/components/funfair-ride-log-initialled-row";

describe("fairground ride operator hut", () => {
  it("FunfairLapBarLockedRow", () => {
    const { rerender } = render(<FunfairLapBarLockedRow />);
    expect(screen.getByText("Not locked")).toBeTruthy();
    rerender(<FunfairLapBarLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("FunfairLooseItemsStowedRow", () => {
    const { rerender } = render(<FunfairLooseItemsStowedRow />);
    expect(screen.getByText("Not stowed")).toBeTruthy();
    rerender(<FunfairLooseItemsStowedRow stowed />);
    expect(screen.getByText("Stowed")).toBeTruthy();
  });
  it("FunfairTokensCollectedRow", () => {
    const { rerender } = render(<FunfairTokensCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<FunfairTokensCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("FunfairPlatformGateClosedRow", () => {
    const { rerender } = render(<FunfairPlatformGateClosedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<FunfairPlatformGateClosedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("FunfairRiderCountTalliedRow", () => {
    const { rerender } = render(<FunfairRiderCountTalliedRow />);
    expect(screen.getByText("Not tallied")).toBeTruthy();
    rerender(<FunfairRiderCountTalliedRow tallied />);
    expect(screen.getByText("Tallied")).toBeTruthy();
  });
  it("FunfairTestRunCompletedRow", () => {
    const { rerender } = render(<FunfairTestRunCompletedRow />);
    expect(screen.getByText("Not completed")).toBeTruthy();
    rerender(<FunfairTestRunCompletedRow completed />);
    expect(screen.getByText("Completed")).toBeTruthy();
  });
  it("FunfairRideDispatchedRow", () => {
    const { rerender } = render(<FunfairRideDispatchedRow />);
    expect(screen.getByText("Not dispatched")).toBeTruthy();
    rerender(<FunfairRideDispatchedRow dispatched />);
    expect(screen.getByText("Dispatched")).toBeTruthy();
  });
  it("FunfairQueueRailResetRow", () => {
    const { rerender } = render(<FunfairQueueRailResetRow />);
    expect(screen.getByText("Not reset")).toBeTruthy();
    rerender(<FunfairQueueRailResetRow reset />);
    expect(screen.getByText("Reset")).toBeTruthy();
  });
  it("FunfairFloorSweptRow", () => {
    const { rerender } = render(<FunfairFloorSweptRow />);
    expect(screen.getByText("Not swept")).toBeTruthy();
    rerender(<FunfairFloorSweptRow swept />);
    expect(screen.getByText("Swept")).toBeTruthy();
  });
  it("FunfairMusicVolumeLoweredRow", () => {
    const { rerender } = render(<FunfairMusicVolumeLoweredRow />);
    expect(screen.getByText("Not lowered")).toBeTruthy();
    rerender(<FunfairMusicVolumeLoweredRow lowered />);
    expect(screen.getByText("Lowered")).toBeTruthy();
  });
  it("FunfairInspectionStickerCheckedRow", () => {
    const { rerender } = render(<FunfairInspectionStickerCheckedRow />);
    expect(screen.getByText("Sticker not checked")).toBeTruthy();
    rerender(<FunfairInspectionStickerCheckedRow stickerChecked />);
    expect(screen.getByText("Sticker checked")).toBeTruthy();
  });
  it("FunfairRideLogInitialledRow", () => {
    const { rerender } = render(<FunfairRideLogInitialledRow />);
    expect(screen.getByText("Not initialled")).toBeTruthy();
    rerender(<FunfairRideLogInitialledRow initialled />);
    expect(screen.getByText("Initialled")).toBeTruthy();
  });
});
