import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HarbourmasterBerthDuesCollectedRow } from "../src/components/harbourmaster-berth-dues-collected-row";
import { HarbourmasterTideTableChalkedRow } from "../src/components/harbourmaster-tide-table-chalked-row";
import { HarbourmasterVisitingYachtsRegisteredRow } from "../src/components/harbourmaster-visiting-yachts-registered-row";
import { HarbourmasterPontoonLightsTestedRow } from "../src/components/harbourmaster-pontoon-lights-tested-row";
import { HarbourmasterFuelHoseStowedRow } from "../src/components/harbourmaster-fuel-hose-stowed-row";
import { HarbourmasterChannelMarkersInspectedRow } from "../src/components/harbourmaster-channel-markers-inspected-row";
import { HarbourmasterRadioWatchLoggedRow } from "../src/components/harbourmaster-radio-watch-logged-row";
import { HarbourmasterSlipwayHosedDownRow } from "../src/components/harbourmaster-slipway-hosed-down-row";
import { HarbourmasterLifebuoyCountedRow } from "../src/components/harbourmaster-lifebuoy-counted-row";
import { HarbourmasterStormConeHoistedRow } from "../src/components/harbourmaster-storm-cone-hoisted-row";
import { HarbourmasterMooringChartPinnedRow } from "../src/components/harbourmaster-mooring-chart-pinned-row";
import { HarbourmasterLandingPermitsStampedRow } from "../src/components/harbourmaster-landing-permits-stamped-row";

describe("harbourmaster harbour office", () => {
  it("HarbourmasterBerthDuesCollectedRow", () => {
    const { rerender } = render(<HarbourmasterBerthDuesCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<HarbourmasterBerthDuesCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("HarbourmasterTideTableChalkedRow", () => {
    const { rerender } = render(<HarbourmasterTideTableChalkedRow />);
    expect(screen.getByText("Not chalked")).toBeTruthy();
    rerender(<HarbourmasterTideTableChalkedRow chalked />);
    expect(screen.getByText("Chalked")).toBeTruthy();
  });
  it("HarbourmasterVisitingYachtsRegisteredRow", () => {
    const { rerender } = render(<HarbourmasterVisitingYachtsRegisteredRow />);
    expect(screen.getByText("Not registered")).toBeTruthy();
    rerender(<HarbourmasterVisitingYachtsRegisteredRow registered />);
    expect(screen.getByText("Registered")).toBeTruthy();
  });
  it("HarbourmasterPontoonLightsTestedRow", () => {
    const { rerender } = render(<HarbourmasterPontoonLightsTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<HarbourmasterPontoonLightsTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("HarbourmasterFuelHoseStowedRow", () => {
    const { rerender } = render(<HarbourmasterFuelHoseStowedRow />);
    expect(screen.getByText("Not stowed")).toBeTruthy();
    rerender(<HarbourmasterFuelHoseStowedRow stowed />);
    expect(screen.getByText("Stowed")).toBeTruthy();
  });
  it("HarbourmasterChannelMarkersInspectedRow", () => {
    const { rerender } = render(<HarbourmasterChannelMarkersInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<HarbourmasterChannelMarkersInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("HarbourmasterRadioWatchLoggedRow", () => {
    const { rerender } = render(<HarbourmasterRadioWatchLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<HarbourmasterRadioWatchLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("HarbourmasterSlipwayHosedDownRow", () => {
    const { rerender } = render(<HarbourmasterSlipwayHosedDownRow />);
    expect(screen.getByText("Not hosed down")).toBeTruthy();
    rerender(<HarbourmasterSlipwayHosedDownRow hosed />);
    expect(screen.getByText("Hosed down")).toBeTruthy();
  });
  it("HarbourmasterLifebuoyCountedRow", () => {
    const { rerender } = render(<HarbourmasterLifebuoyCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<HarbourmasterLifebuoyCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("HarbourmasterStormConeHoistedRow", () => {
    const { rerender } = render(<HarbourmasterStormConeHoistedRow />);
    expect(screen.getByText("Not hoisted")).toBeTruthy();
    rerender(<HarbourmasterStormConeHoistedRow hoisted />);
    expect(screen.getByText("Hoisted")).toBeTruthy();
  });
  it("HarbourmasterMooringChartPinnedRow", () => {
    const { rerender } = render(<HarbourmasterMooringChartPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<HarbourmasterMooringChartPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("HarbourmasterLandingPermitsStampedRow", () => {
    const { rerender } = render(<HarbourmasterLandingPermitsStampedRow />);
    expect(screen.getByText("Not stamped")).toBeTruthy();
    rerender(<HarbourmasterLandingPermitsStampedRow stamped />);
    expect(screen.getByText("Stamped")).toBeTruthy();
  });
});
