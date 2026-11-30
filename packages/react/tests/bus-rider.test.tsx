import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { NextBusArrivalRow } from "../src/components/next-bus-arrival-row";
import { BusStopPlatformRow } from "../src/components/bus-stop-platform-row";
import { ServiceDisruptionNoticeRow } from "../src/components/service-disruption-notice-row";
import { FareCapProgressTile } from "../src/components/fare-cap-progress-tile";
import { BusCrowdingLevelChip } from "../src/components/bus-crowding-level-chip";
import { TransferConnectionRow } from "../src/components/transfer-connection-row";
import { SavedTripCommuteRow } from "../src/components/saved-trip-commute-row";
import { AccessibilityFeatureChip } from "../src/components/accessibility-feature-chip";
import { TapOnJourneyRow } from "../src/components/tap-on-journey-row";
import { LastBusWarningRow } from "../src/components/last-bus-warning-row";
import { RouteDelayHistoryTile } from "../src/components/route-delay-history-tile";
import { LostPropertyEnquiryRow } from "../src/components/lost-property-enquiry-row";

describe("bus rider", () => {
  it("next bus live, due, scheduled", () => {
    const { rerender } = render(<NextBusArrivalRow />);
    expect(screen.getByText("4 min")).toBeTruthy();
    expect(screen.getByText("Live")).toBeTruthy();
    rerender(<NextBusArrivalRow minutes={0} live={false} />);
    expect(screen.getByText("Due")).toBeTruthy();
    expect(screen.getByText("Scheduled")).toBeTruthy();
  });
  it("platform row pluralises", () => {
    const { rerender } = render(<BusStopPlatformRow />);
    expect(screen.getByText("5 departures")).toBeTruthy();
    rerender(<BusStopPlatformRow departures={1} />);
    expect(screen.getByText("1 departure")).toBeTruthy();
    expect(screen.getByLabelText("Bay C")).toBeTruthy();
  });
  it("disruption severities", () => {
    const { rerender } = render(<ServiceDisruptionNoticeRow />);
    expect(screen.getByText("Major delays")).toBeTruthy();
    rerender(<ServiceDisruptionNoticeRow severity="minor" />);
    expect(screen.getByText("Minor delays")).toBeTruthy();
    rerender(<ServiceDisruptionNoticeRow severity="suspended" />);
    expect(screen.getByText("Suspended")).toBeTruthy();
  });
  it("fare cap progress and capped", () => {
    const { rerender } = render(<FareCapProgressTile />);
    expect(screen.getByText("$1.60 more until rides are free")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("68 percent of the cap");
    rerender(<FareCapProgressTile spent={6} />);
    expect(screen.getByText(/Cap reached/)).toBeTruthy();
  });
  it("crowding levels", () => {
    const { rerender } = render(<BusCrowdingLevelChip />);
    expect(screen.getByText("Standing room only")).toBeTruthy();
    rerender(<BusCrowdingLevelChip level="seats" />);
    expect(screen.getByText("Seats available")).toBeTruthy();
    rerender(<BusCrowdingLevelChip level="full" />);
    expect(screen.getByText("Very full")).toBeTruthy();
  });
  it("transfer verdicts", () => {
    const { rerender } = render(<TransferConnectionRow />);
    expect(screen.getByText("6 min wait")).toBeTruthy();
    rerender(<TransferConnectionRow waitMinutes={2} />);
    expect(screen.getByText("Tight, 2 min")).toBeTruthy();
    rerender(<TransferConnectionRow waitMinutes={-1} />);
    expect(screen.getByText("Likely missed")).toBeTruthy();
  });
  it("saved trip go", () => {
    const fn = vi.fn();
    render(<SavedTripCommuteRow onGo={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("accessibility feature states", () => {
    const { rerender } = render(<AccessibilityFeatureChip />);
    expect(screen.getByText("Step free boarding")).toBeTruthy();
    expect(screen.queryByText("Not on this bus")).toBeNull();
    rerender(<AccessibilityFeatureChip available={false} />);
    expect(screen.getByText("Not on this bus")).toBeTruthy();
  });
  it("tap on reminder toggle", () => {
    const fn = vi.fn();
    render(<TapOnJourneyRow onRemindChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Remind me" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Reminder on" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("last bus urgency", () => {
    const { rerender } = render(<LastBusWarningRow />);
    expect(screen.getByText("24 min left")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    rerender(<LastBusWarningRow minutesLeft={8} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    rerender(<LastBusWarningRow minutesLeft={0} />);
    expect(screen.getByText("Already left")).toBeTruthy();
  });
  it("delay history average and bars", () => {
    render(<RouteDelayHistoryTile />);
    expect(screen.getByText("Avg 3.9 min late")).toBeTruthy();
    expect(screen.getAllByRole("img").length).toBe(7);
  });
  it("lost property chase only when logged", () => {
    const fn = vi.fn();
    const { rerender } = render(<LostPropertyEnquiryRow onChase={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Chase" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<LostPropertyEnquiryRow status="found" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Found")).toBeTruthy();
  });
});
