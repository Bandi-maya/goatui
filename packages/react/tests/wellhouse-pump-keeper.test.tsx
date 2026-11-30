import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WellhousePumpHandlePrimedRow } from "../src/components/wellhouse-pump-handle-primed-row";
import { WellhouseLeatherWasherReplacedRow } from "../src/components/wellhouse-leather-washer-replaced-row";
import { WellhouseBucketRopeCoiledRow } from "../src/components/wellhouse-bucket-rope-coiled-row";
import { WellhouseCoverBoardsLaidRow } from "../src/components/wellhouse-cover-boards-laid-row";
import { WellhouseTroughScrubbedRow } from "../src/components/wellhouse-trough-scrubbed-row";
import { WellhouseSampleBottleFilledRow } from "../src/components/wellhouse-sample-bottle-filled-row";
import { WellhouseDepthDipRecordedRow } from "../src/components/wellhouse-depth-dip-recorded-row";
import { WellhouseHeadStonesWashedRow } from "../src/components/wellhouse-head-stones-washed-row";
import { WellhouseLidPadlockedRow } from "../src/components/wellhouse-lid-padlocked-row";
import { WellhouseFrostLagFittedRow } from "../src/components/wellhouse-frost-lag-fitted-row";
import { WellhouseKeeperRotaPinnedRow } from "../src/components/wellhouse-keeper-rota-pinned-row";
import { WellhouseGuardRailCheckedRow } from "../src/components/wellhouse-guard-rail-checked-row";

describe("wellhouse pump keeper", () => {
  it("WellhousePumpHandlePrimedRow", () => {
    const { rerender } = render(<WellhousePumpHandlePrimedRow />);
    expect(screen.getByText("Not primed")).toBeTruthy();
    rerender(<WellhousePumpHandlePrimedRow primed />);
    expect(screen.getByText("Primed")).toBeTruthy();
  });
  it("WellhouseLeatherWasherReplacedRow", () => {
    const { rerender } = render(<WellhouseLeatherWasherReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<WellhouseLeatherWasherReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("WellhouseBucketRopeCoiledRow", () => {
    const { rerender } = render(<WellhouseBucketRopeCoiledRow />);
    expect(screen.getByText("Not coiled")).toBeTruthy();
    rerender(<WellhouseBucketRopeCoiledRow coiled />);
    expect(screen.getByText("Coiled")).toBeTruthy();
  });
  it("WellhouseCoverBoardsLaidRow", () => {
    const { rerender } = render(<WellhouseCoverBoardsLaidRow />);
    expect(screen.getByText("Not laid")).toBeTruthy();
    rerender(<WellhouseCoverBoardsLaidRow laid />);
    expect(screen.getByText("Laid")).toBeTruthy();
  });
  it("WellhouseTroughScrubbedRow", () => {
    const { rerender } = render(<WellhouseTroughScrubbedRow />);
    expect(screen.getByText("Not scrubbed")).toBeTruthy();
    rerender(<WellhouseTroughScrubbedRow scrubbed />);
    expect(screen.getByText("Scrubbed")).toBeTruthy();
  });
  it("WellhouseSampleBottleFilledRow", () => {
    const { rerender } = render(<WellhouseSampleBottleFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<WellhouseSampleBottleFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("WellhouseDepthDipRecordedRow", () => {
    const { rerender } = render(<WellhouseDepthDipRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<WellhouseDepthDipRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("WellhouseHeadStonesWashedRow", () => {
    const { rerender } = render(<WellhouseHeadStonesWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<WellhouseHeadStonesWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("WellhouseLidPadlockedRow", () => {
    const { rerender } = render(<WellhouseLidPadlockedRow />);
    expect(screen.getByText("Not padlocked")).toBeTruthy();
    rerender(<WellhouseLidPadlockedRow padlocked />);
    expect(screen.getByText("Padlocked")).toBeTruthy();
  });
  it("WellhouseFrostLagFittedRow", () => {
    const { rerender } = render(<WellhouseFrostLagFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WellhouseFrostLagFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("WellhouseKeeperRotaPinnedRow", () => {
    const { rerender } = render(<WellhouseKeeperRotaPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<WellhouseKeeperRotaPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("WellhouseGuardRailCheckedRow", () => {
    const { rerender } = render(<WellhouseGuardRailCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<WellhouseGuardRailCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
});
