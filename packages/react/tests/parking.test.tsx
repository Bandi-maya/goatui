import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SpotStatusCell } from "../src/components/spot-status-cell";
import { LotOccupancyBar } from "../src/components/lot-occupancy-bar";
import { ValetTicketCard } from "../src/components/valet-ticket-card";
import { RetrievalRequestRow } from "../src/components/retrieval-request-row";
import { IntakeConditionRow } from "../src/components/intake-condition-row";
import { RateCardRow } from "../src/components/rate-card-row";
import { PermitHolderRow } from "../src/components/permit-holder-row";
import { BayFeatureChip } from "../src/components/bay-feature-chip";
import { OverstayWarningRow } from "../src/components/overstay-warning-row";
import { PlateLookupRow } from "../src/components/plate-lookup-row";
import { AttendantHandoverRow } from "../src/components/attendant-handover-row";
import { LotZoneChip } from "../src/components/lot-zone-chip";

describe("SpotStatusCell", () => {
  it("renders spot, status and plate detail", () => {
    render(<SpotStatusCell spot="B-14" status="occupied" detail="KA 05 MJ 4412" />);
    expect(screen.getByText("B-14")).toBeTruthy();
    expect(screen.getByText("Occupied")).toBeTruthy();
    expect(screen.getByText("KA 05 MJ 4412")).toBeTruthy();
  });
});

describe("LotOccupancyBar", () => {
  it("progressbar reflects occupied bays", () => {
    render(<LotOccupancyBar lot="Basement 1" occupied={84} capacity={120} />);
    const bar = screen.getByRole("progressbar", { name: /Basement 1/ });
    expect(bar.getAttribute("aria-valuenow")).toBe("84");
    expect(bar.getAttribute("aria-valuemax")).toBe("120");
  });
});

describe("ValetTicketCard", () => {
  it("shows the ticket number, plate and stand", () => {
    render(<ValetTicketCard ticketNumber="A-0237" plate="KA 05 MJ 4412" stand="Grand Hyatt portico" />);
    expect(screen.getByText("A-0237")).toBeTruthy();
    expect(screen.getByText("KA 05 MJ 4412")).toBeTruthy();
    expect(screen.getByText(/Grand Hyatt portico/)).toBeTruthy();
  });
});

describe("RetrievalRequestRow", () => {
  it("shows ETA while fetching", () => {
    render(<RetrievalRequestRow plate="KA 05 MJ 4412" etaMinutes={6} status="fetching" />);
    expect(screen.getByText(/6 min/)).toBeTruthy();
    expect(screen.getByText("Fetching")).toBeTruthy();
  });
});

describe("IntakeConditionRow", () => {
  it("renders fuel, notes and photo count", () => {
    render(<IntakeConditionRow fuelPct={40} damageNotes="Scratch on rear left door" photoCount={4} />);
    expect(screen.getByRole("img", { name: /Fuel at intake: 40 percent/ })).toBeTruthy();
    expect(screen.getByText(/Scratch on rear left door/)).toBeTruthy();
  });
});

describe("RateCardRow", () => {
  it("shows band and price", () => {
    render(<RateCardRow band="First 2 hours" price="₹60" />);
    expect(screen.getByText("First 2 hours")).toBeTruthy();
    expect(screen.getByText("₹60")).toBeTruthy();
  });
});

describe("PermitHolderRow", () => {
  it("shows holder, zone and validity", () => {
    render(<PermitHolderRow name="Nikhil Anand" permitZone="Zone R2, reserved" validThrough="31 Dec 2026" />);
    expect(screen.getByText(/Nikhil Anand/)).toBeTruthy();
    expect(screen.getByText("Active")).toBeTruthy();
  });
});

describe("BayFeatureChip", () => {
  it("shows free count or full", () => {
    const { rerender } = render(<BayFeatureChip feature="ev" free={4} total={12} />);
    expect(screen.getByText("4/12")).toBeTruthy();
    rerender(<BayFeatureChip feature="ev" free={0} total={12} />);
    expect(screen.getByText("Full")).toBeTruthy();
  });
});

describe("OverstayWarningRow", () => {
  it("fires onExtend", () => {
    const onExtend = vi.fn();
    render(<OverstayWarningRow plate="KA 03 NM 1188" overMinutes={47} onExtend={onExtend} />);
    fireEvent.click(screen.getByRole("button", { name: /extend/i }));
    expect(onExtend).toHaveBeenCalledOnce();
    expect(screen.getByText(/47 min over/)).toBeTruthy();
  });
});

describe("PlateLookupRow", () => {
  it("renders plate, spot and since", () => {
    render(<PlateLookupRow plate="KA 05 MJ 4412" spot="B-14, Basement 1" parkedSince="7:42 PM" />);
    expect(screen.getByText("KA 05 MJ 4412")).toBeTruthy();
    expect(screen.getByText(/B-14, Basement 1/)).toBeTruthy();
  });
});

describe("AttendantHandoverRow", () => {
  it("shows handover pair and counts", () => {
    render(<AttendantHandoverRow outgoing="Prakash" incoming="Salman" openTickets={14} keysOnBoard={14} />);
    expect(screen.getByText(/hands over to/)).toBeTruthy();
    expect(screen.getByText(/14 open tickets/)).toBeTruthy();
  });
});

describe("LotZoneChip", () => {
  it("fires onSelect with the zone", () => {
    const onSelect = vi.fn();
    render(<LotZoneChip zone="Zone A" free={18} total={40} onSelect={onSelect} />);
    const chip = screen.getByRole("button", { name: /Zone A/ });
    fireEvent.click(chip);
    expect(onSelect).toHaveBeenCalledWith("Zone A");
  });
});
