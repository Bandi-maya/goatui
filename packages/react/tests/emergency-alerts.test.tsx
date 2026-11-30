import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { EvacuationZoneStatusRow } from "../src/components/evacuation-zone-status-row";
import { ShelterCapacityTile } from "../src/components/shelter-capacity-tile";
import { RoadClosureNoticeRow } from "../src/components/road-closure-notice-row";
import { AirQualityIndexChip } from "../src/components/air-quality-index-chip";
import { EmergencyContactCheckInRow } from "../src/components/emergency-contact-check-in-row";
import { GoBagChecklistRow } from "../src/components/go-bag-checklist-row";
import { AlertLevelBannerChip } from "../src/components/alert-level-banner-chip";
import { PowerOutageEstimateRow } from "../src/components/power-outage-estimate-row";
import { WaterBoilAdvisoryChip } from "../src/components/water-boil-advisory-chip";
import { RescueRequestStatusRow } from "../src/components/rescue-request-status-row";
import { SupplyDistributionPointRow } from "../src/components/supply-distribution-point-row";
import { AllClearNoticeRow } from "../src/components/all-clear-notice-row";
import { aqiCategory } from "../src/components/air-quality-index-chip";

describe("emergency alerts", () => {
  it("evacuation zone levels and map", () => {
    const fn = vi.fn();
    const { rerender } = render(<EvacuationZoneStatusRow onViewMap={fn} />);
    expect(screen.getByText("Be ready")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Map" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<EvacuationZoneStatusRow status="order" />);
    expect(screen.getByText("Leave now")).toBeTruthy();
    rerender(<EvacuationZoneStatusRow status="normal" />);
    expect(screen.getByText("No action")).toBeTruthy();
  });
  it("shelter capacity verdicts", () => {
    const { rerender } = render(<ShelterCapacityTile occupied={100} capacity={300} />);
    expect(screen.getByText(/Space available/)).toBeTruthy();
    rerender(<ShelterCapacityTile occupied={270} capacity={300} />);
    expect(screen.getByText(/Filling fast/)).toBeTruthy();
    rerender(<ShelterCapacityTile occupied={300} capacity={300} pets={false} />);
    expect(screen.getByText(/Full/)).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("100 percent full");
  });
  it("road closure and reopened", () => {
    const { rerender } = render(<RoadClosureNoticeRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    expect(screen.getByText(/Detour:/)).toBeTruthy();
    rerender(<RoadClosureNoticeRow reopened />);
    expect(screen.getByText("Reopened")).toBeTruthy();
    expect(screen.queryByText(/Detour:/)).toBeNull();
  });
  it("aqi categories", () => {
    expect(aqiCategory(30).label).toBe("Good");
    expect(aqiCategory(100).label).toBe("Moderate");
    expect(aqiCategory(150).label).toBe("Unhealthy for sensitive groups");
    expect(aqiCategory(200).label).toBe("Unhealthy");
    expect(aqiCategory(300).label).toBe("Very unhealthy");
    expect(aqiCategory(301).label).toBe("Hazardous");
    render(<AirQualityIndexChip aqi={42} />);
    expect(screen.getByText("AQI 42")).toBeTruthy();
  });
  it("check in ask again only when not safe", () => {
    const fn = vi.fn();
    const { rerender } = render(<EmergencyContactCheckInRow onAskAgain={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Ask again" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<EmergencyContactCheckInRow state="safe" />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Safe")).toBeTruthy();
  });
  it("go bag toggle", () => {
    const fn = vi.fn();
    render(<GoBagChecklistRow onPackedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Pack" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Packed" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("alert level roles", () => {
    const { rerender } = render(<AlertLevelBannerChip level="advisory" />);
    expect(screen.getByRole("status")).toBeTruthy();
    rerender(<AlertLevelBannerChip level="emergency" message="Evacuate now" />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Emergency")).toBeTruthy();
  });
  it("power outage", () => {
    const { rerender } = render(<PowerOutageEstimateRow />);
    expect(screen.getByText("1,840 homes out")).toBeTruthy();
    rerender(<PowerOutageEstimateRow restored />);
    expect(screen.getByText("Power restored")).toBeTruthy();
  });
  it("boil advisory", () => {
    const { rerender } = render(<WaterBoilAdvisoryChip />);
    expect(screen.getByText("Boil water before drinking")).toBeTruthy();
    rerender(<WaterBoilAdvisoryChip lifted />);
    expect(screen.getByText("Boil advisory lifted")).toBeTruthy();
  });
  it("rescue steps", () => {
    const { rerender } = render(<RescueRequestStatusRow />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("2");
    rerender(<RescueRequestStatusRow step="resolved" />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("4");
    expect(screen.getByText("Resolved")).toBeTruthy();
  });
  it("distribution point", () => {
    const { rerender } = render(<SupplyDistributionPointRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<SupplyDistributionPointRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("all clear", () => {
    render(<AllClearNoticeRow />);
    expect(screen.getByRole("status")).toBeTruthy();
    expect(screen.getByText("All clear")).toBeTruthy();
  });
});
