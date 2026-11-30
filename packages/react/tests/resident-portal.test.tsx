import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { KeyFobAccessRow } from "../src/components/key-fob-access-row";
import { WaterShutoffNoticeChip } from "../src/components/water-shutoff-notice-chip";
import { IntercomContactRow } from "../src/components/intercom-contact-row";
import { NoiseComplaintLogRow } from "../src/components/noise-complaint-log-row";
import { UtilityMeterReadingTile } from "../src/components/utility-meter-reading-tile";
import { MaintenanceRequestStatusRow } from "../src/components/maintenance-request-status-row";
import { VisitorPreApprovalRow } from "../src/components/visitor-pre-approval-row";
import { QuietHoursNoticeChip } from "../src/components/quiet-hours-notice-chip";
import { MoveOutChecklistRow } from "../src/components/move-out-checklist-row";
import { BuildingAnnouncementRow } from "../src/components/building-announcement-row";
import { LiftOutageNoticeChip } from "../src/components/lift-outage-notice-chip";
import { BinCollectionDayTile } from "../src/components/bin-collection-day-tile";

describe("resident portal", () => {
  it("key fob switch", () => {
    const fn = vi.fn();
    render(<KeyFobAccessRow onActiveChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Active" }));
    expect(fn).toHaveBeenCalledWith(false);
    expect(screen.getByRole("button", { name: "Deactivated" })).toBeTruthy();
  });
  it("water shutoff states", () => {
    const { rerender } = render(<WaterShutoffNoticeChip />);
    expect(screen.getByText("Water off")).toBeTruthy();
    rerender(<WaterShutoffNoticeChip state="active" />);
    expect(screen.getByText("Water is off")).toBeTruthy();
    rerender(<WaterShutoffNoticeChip state="restored" />);
    expect(screen.getByText("Water restored")).toBeTruthy();
  });
  it("intercom call", () => {
    const fn = vi.fn();
    render(<IntercomContactRow onCall={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Call" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("noise status", () => {
    render(<NoiseComplaintLogRow status="warned" />);
    expect(screen.getByText("warned")).toBeTruthy();
  });
  it("meter change", () => {
    const { rerender } = render(<UtilityMeterReadingTile reading={1500} changePct={8} />);
    expect(screen.getByText("Up 8% on last month")).toBeTruthy();
    rerender(<UtilityMeterReadingTile changePct={-5} />);
    expect(screen.getByText("Down 5% on last month")).toBeTruthy();
    rerender(<UtilityMeterReadingTile changePct={0} />);
    expect(screen.getByText("Same as last month")).toBeTruthy();
  });
  it("maintenance progress", () => {
    const { rerender } = render(<MaintenanceRequestStatusRow step="assigned" />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("2");
    rerender(<MaintenanceRequestStatusRow step="done" />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("4");
  });
  it("visitor approve", () => {
    const fn = vi.fn();
    render(<VisitorPreApprovalRow onApprovedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Approved" })).toBeTruthy();
  });
  it("quiet hours", () => {
    const { rerender } = render(<QuietHoursNoticeChip />);
    expect(screen.getByText("Quiet hours")).toBeTruthy();
    rerender(<QuietHoursNoticeChip active />);
    expect(screen.getByText("Quiet hours now")).toBeTruthy();
  });
  it("move out task", () => {
    const fn = vi.fn();
    render(<MoveOutChecklistRow onDoneChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("announcement important", () => {
    const { rerender } = render(<BuildingAnnouncementRow />);
    expect(screen.queryByText("Important")).toBeNull();
    rerender(<BuildingAnnouncementRow important />);
    expect(screen.getByText("Important")).toBeTruthy();
  });
  it("lift outage", () => {
    const { rerender } = render(<LiftOutageNoticeChip lift="Lift A" />);
    expect(screen.getByText("Lift A out of service")).toBeTruthy();
    rerender(<LiftOutageNoticeChip lift="Lift A" restored />);
    expect(screen.getByText("Lift A back in service")).toBeTruthy();
  });
  it("bin collection", () => {
    render(<BinCollectionDayTile day="Friday" bins={["garden", "recycling", "general"]} />);
    expect(screen.getByText("Friday")).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(3);
  });
});
