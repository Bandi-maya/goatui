import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { HairAndMakeupRoomRow } from "../src/components/hair-and-makeup-room-row";
import { MusicAndNoiseRow } from "../src/components/music-and-noise-row";
import { OvertimeRateRow } from "../src/components/overtime-rate-row";
import { StudioFloorAreaRow } from "../src/components/studio-floor-area-row";
import { GreenRoomRefreshmentsRow } from "../src/components/green-room-refreshments-row";
import { SafetyBriefingAckRow } from "../src/components/safety-briefing-ack-row";
import { LoadInDockWindowRow } from "../src/components/load-in-dock-window-row";
import { PowerCapacityNoteRow } from "../src/components/power-capacity-note-row";
import { ClientMonitorFeedRow } from "../src/components/client-monitor-feed-row";
import { SmokeAndHazeApprovalRow } from "../src/components/smoke-and-haze-approval-row";
import { ResetAndCleanupFeeRow } from "../src/components/reset-and-cleanup-fee-row";
import { SetBuildStrikeTimeRow } from "../src/components/set-build-strike-time-row";

describe("studio hire", () => {
  it("makeup room", () => {
    const { rerender } = render(<HairAndMakeupRoomRow />);
    expect(screen.getByText("Free")).toBeTruthy();
    rerender(<HairAndMakeupRoomRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("music rule", () => {
    const { rerender } = render(<MusicAndNoiseRow />);
    expect(screen.getByText("Allowed")).toBeTruthy();
    rerender(<MusicAndNoiseRow allowed={false} />);
    expect(screen.getByText("Quiet only")).toBeTruthy();
  });
  it("overtime rate", () => {
    render(<OvertimeRateRow rate="$120 per hour" />);
    expect(screen.getByText("$120 per hour")).toBeTruthy();
  });
  it("floor select", () => {
    const fn = vi.fn();
    render(<StudioFloorAreaRow onSelectedChange={fn} />);
    expect(screen.getByText("108 sq m")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("refreshments add", () => {
    const fn = vi.fn();
    render(<GreenRoomRefreshmentsRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("briefing acknowledge", () => {
    const fn = vi.fn();
    render(<SafetyBriefingAckRow onAcknowledge={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }));
    expect(fn).toHaveBeenCalledOnce();
    expect((screen.getByRole("button", { name: "Acknowledged" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("dock reserved", () => {
    const { rerender } = render(<LoadInDockWindowRow />);
    expect(screen.getByText("Not reserved")).toBeTruthy();
    rerender(<LoadInDockWindowRow reserved />);
    expect(screen.getByText("Reserved")).toBeTruthy();
  });
  it("power covered", () => {
    const { rerender } = render(<PowerCapacityNoteRow />);
    expect(screen.getByText("Covers kit")).toBeTruthy();
    rerender(<PowerCapacityNoteRow covered={false} />);
    expect(screen.getByText("Check kit")).toBeTruthy();
  });
  it("monitor live", () => {
    const { rerender } = render(<ClientMonitorFeedRow />);
    expect(screen.getByText("Off")).toBeTruthy();
    rerender(<ClientMonitorFeedRow live />);
    expect(screen.getByText("Live")).toBeTruthy();
  });
  it("haze states", () => {
    const { rerender } = render(<SmokeAndHazeApprovalRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<SmokeAndHazeApprovalRow state="approved" />);
    expect(screen.getByText("Approved")).toBeTruthy();
    rerender(<SmokeAndHazeApprovalRow state="declined" />);
    expect(screen.getByText("Declined")).toBeTruthy();
  });
  it("cleanup fee included", () => {
    const { rerender } = render(<ResetAndCleanupFeeRow />);
    expect(screen.getByText("Extra")).toBeTruthy();
    rerender(<ResetAndCleanupFeeRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("build strike states", () => {
    const { rerender } = render(<SetBuildStrikeTimeRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<SetBuildStrikeTimeRow state="built" />);
    expect(screen.getByText("Built")).toBeTruthy();
    rerender(<SetBuildStrikeTimeRow state="struck" />);
    expect(screen.getByText("Struck")).toBeTruthy();
  });
});
