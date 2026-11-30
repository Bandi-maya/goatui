import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ServiceDueTile } from "../src/components/service-due-tile";
import { OdometerLogRow } from "../src/components/odometer-log-row";
import { FuelEconomyTile } from "../src/components/fuel-economy-tile";
import { TirePressureRow } from "../src/components/tire-pressure-row";
import { RegistrationRenewalRow } from "../src/components/registration-renewal-row";
import { TripLogRow } from "../src/components/trip-log-row";
import { MaintenanceHistoryRow } from "../src/components/maintenance-history-row";
import { WarrantyMeter } from "../src/components/warranty-meter";
import { RecallNoticeBanner } from "../src/components/recall-notice-banner";
import { ParkingTimerCard } from "../src/components/parking-timer-card";
import { ChargingSessionRow } from "../src/components/charging-session-row";
import { RoadsideAssistCard } from "../src/components/roadside-assist-card";

describe("Vehicle care UI", () => {
  it("ServiceDueTile: overdue tone and countdown", () => {
    render(<ServiceDueTile dueInDays={-4} dueAtKm={62000} currentKm={61500} />);
    expect(screen.getByText("4d overdue")).toHaveClass("text-destructive");
    expect(screen.getByText(/500 km left/)).toBeInTheDocument();
  });
  it("OdometerLogRow: reading and delta", () => {
    render(<OdometerLogRow readingKm={61450} deltaKm={412} note="Highway" />);
    expect(screen.getByText("61,450 km")).toBeInTheDocument();
    expect(screen.getByText("+412 km")).toBeInTheDocument();
  });
  it("FuelEconomyTile: current reading and unit", () => {
    render(<FuelEconomyTile readings={[14, 15.3]} />);
    expect(screen.getByText("15.3")).toBeInTheDocument();
    expect(screen.getByText("km/l")).toBeInTheDocument();
  });
  it("TirePressureRow: under-inflation tone", () => {
    render(<TirePressureRow position="Front left" pressureBar={2.0} recommendedBar={2.3} />);
    expect(screen.getByText("2.0 bar")).toHaveClass("text-destructive");
    expect(screen.getByText("rec 2.3")).toBeInTheDocument();
  });
  it("RegistrationRenewalRow: renew action", () => {
    const onRenew = vi.fn();
    render(<RegistrationRenewalRow daysLeft={20} onRenew={onRenew} />);
    expect(screen.getByText("20 days left")).toHaveClass("text-warning");
    fireEvent.click(screen.getByRole("button", { name: "Renew" }));
    expect(onRenew).toHaveBeenCalled();
  });
  it("TripLogRow: route, distance and tag", () => {
    render(<TripLogRow from="HSR Layout" to="Whitefield" distanceKm={18.4} durationMin={52} />);
    expect(screen.getByText(/18.4 km/)).toBeInTheDocument();
    expect(screen.getByText("business")).toBeInTheDocument();
  });
  it("MaintenanceHistoryRow: service, shop and cost", () => {
    render(<MaintenanceHistoryRow service="Brake pads" shop="Bosch" cost="Rs 6,400" />);
    expect(screen.getByText("Brake pads")).toBeInTheDocument();
    expect(screen.getByText("Rs 6,400")).toBeInTheDocument();
  });
  it("WarrantyMeter: progress and remaining", () => {
    render(<WarrantyMeter usedPct={62} remainingKm={24000} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "62");
    expect(screen.getByText(/24,000 km remaining/)).toBeInTheDocument();
  });
  it("RecallNoticeBanner: alert, reference and schedule", () => {
    const onSchedule = vi.fn();
    render(<RecallNoticeBanner reference="RC-2026-118" onSchedule={onSchedule} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("RC-2026-118")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Schedule free repair" }));
    expect(onSchedule).toHaveBeenCalled();
  });
  it("ParkingTimerCard: countdown and low-time tone", () => {
    render(<ParkingTimerCard minutesLeft={12} costSoFar="Rs 40" />);
    expect(screen.getByText(/0:12/)).toHaveClass("text-destructive");
  });
  it("ChargingSessionRow: kwh, duration, gain", () => {
    render(<ChargingSessionRow station="Ather Grid" kwh={22.4} gainedPct={55} />);
    expect(screen.getByText(/22.4 kWh/)).toBeInTheDocument();
    expect(screen.getByText(/\+55%/)).toBeInTheDocument();
  });
  it("RoadsideAssistCard: ETA and call", () => {
    const onCall = vi.fn();
    render(<RoadsideAssistCard etaMin={35} phone="1800-419-9900" onCall={onCall} />);
    expect(screen.getByText(/~35 min away/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /1800-419-9900/ }));
    expect(onCall).toHaveBeenCalled();
  });
});
