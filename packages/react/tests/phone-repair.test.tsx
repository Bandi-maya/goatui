import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RepairIntakeRow, DeviceConditionGridTile, PartStockRow, DiagnosticResultRow, BackupReminderRow, WarrantyPeriodChip, LoanerDeviceRow, PickupCodeTile, ScreenProtectorAddonRow, TechnicianNoteRow, BatteryHealthTileHx as BatteryHealthTile, DeviceIdentifierRow } from "../src";

describe("RepairIntakeRow", () => {
  it("shows ticket details and opens", () => {
    const f = vi.fn();
    render(<RepairIntakeRow device="Pixel 7" issue="Cracked screen" ticket="R-1042" receivedOn="Mar 4" onOpen={f} />);
    expect(screen.getByText("Ticket R-1042 \u00b7 received Mar 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open ticket R-1042" }));
    expect(f).toHaveBeenCalled();
  });
});
describe("DeviceConditionGridTile", () => {
  it("lists area and state pairs", () => {
    render(<DeviceConditionGridTile items={[{ area: "Screen", state: "Cracked" }, { area: "Back", state: "Fine" }]} />);
    expect(screen.getByText("Screen")).toBeInTheDocument();
    expect(screen.getByText("Cracked")).toBeInTheDocument();
    expect(screen.getByText("Fine")).toBeInTheDocument();
  });
});
describe("PartStockRow", () => {
  it("says In stock or Out of stock", () => {
    const { rerender } = render(<PartStockRow part="Screen assembly" stock={3} />);
    expect(screen.getByText("In stock")).toBeInTheDocument();
    expect(screen.getByText("3 on the shelf")).toBeInTheDocument();
    rerender(<PartStockRow part="Screen assembly" stock={0} backOn="Mar 8" />);
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
    expect(screen.getByText("Back Mar 8")).toBeInTheDocument();
    rerender(<PartStockRow part="Screen assembly" stock={0} />);
    expect(screen.getByText("No date yet")).toBeInTheDocument();
  });
});
describe("DiagnosticResultRow", () => {
  it("writes each verdict", () => {
    const { rerender } = render(<DiagnosticResultRow test="Touch" result="pass" detail="All zones respond" />);
    expect(screen.getByText("Pass")).toBeInTheDocument();
    rerender(<DiagnosticResultRow test="Camera" result="warn" />);
    expect(screen.getByText("Check")).toBeInTheDocument();
    rerender(<DiagnosticResultRow test="Speaker" result="fail" />);
    expect(screen.getByText("Fail")).toBeInTheDocument();
  });
});
describe("BackupReminderRow", () => {
  it("confirms the backup", () => {
    const f = vi.fn();
    const { rerender } = render(<BackupReminderRow backedUp={false} onConfirm={f} />);
    expect(screen.getByText("Not backed up")).toBeInTheDocument();
    expect(screen.getByText("No backup on record")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Confirm backup done" }));
    expect(f).toHaveBeenCalled();
    rerender(<BackupReminderRow backedUp lastBackup="Mar 1" onConfirm={f} />);
    expect(screen.getByText("Backed up")).toBeInTheDocument();
    expect(screen.getByText("Last backup Mar 1")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("WarrantyPeriodChip", () => {
  it("writes the days", () => {
    const { rerender } = render(<WarrantyPeriodChip daysLeft={87} />);
    expect(screen.getByRole("status")).toHaveTextContent("Warranty 87 days left");
    rerender(<WarrantyPeriodChip daysLeft={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("Warranty 1 day left");
    rerender(<WarrantyPeriodChip daysLeft={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("Warranty ends today");
    rerender(<WarrantyPeriodChip daysLeft={-3} />);
    expect(screen.getByRole("status")).toHaveTextContent("Warranty expired");
  });
});
describe("LoanerDeviceRow", () => {
  it("says Lent out or Available", () => {
    const f = vi.fn();
    const { rerender } = render(<LoanerDeviceRow model="Moto G" borrower="Dana" dueBack="Mar 9" onReturned={f} />);
    expect(screen.getByText("Lent out")).toBeInTheDocument();
    expect(screen.getByText("Dana \u00b7 due back Mar 9")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Moto G returned" }));
    expect(f).toHaveBeenCalled();
    rerender(<LoanerDeviceRow model="Moto G" onReturned={f} />);
    expect(screen.getByText("Available")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("PickupCodeTile", () => {
  it("spaces the code for screen readers", () => {
    render(<PickupCodeTile code="4829" />);
    expect(screen.getByLabelText("Pickup code 4 8 2 9")).toHaveTextContent("4829");
    expect(screen.getByText("Show this at the counter")).toBeInTheDocument();
  });
});
describe("ScreenProtectorAddonRow", () => {
  it("toggles as a switch", () => {
    const f = vi.fn();
    const { rerender } = render(<ScreenProtectorAddonRow name="Tempered glass" price="$9" added={false} onAddedChange={f} />);
    expect(screen.getByText("$9 \u00b7 Not added")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Add Tempered glass" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<ScreenProtectorAddonRow name="Tempered glass" price="$9" added onAddedChange={f} />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("switch"));
    expect(f).toHaveBeenLastCalledWith(false);
    expect(screen.getByText("$9 \u00b7 Added")).toBeInTheDocument();
  });
});
describe("TechnicianNoteRow", () => {
  it("shows who, when and what", () => {
    render(<TechnicianNoteRow technician="Ravi" note="Water damage near the port." at="Mar 4, 3:10 pm" />);
    expect(screen.getByText("Ravi")).toBeInTheDocument();
    expect(screen.getByText("Water damage near the port.")).toBeInTheDocument();
  });
});
describe("BatteryHealthTile", () => {
  it("says Good, Weak or Replace", () => {
    const { rerender } = render(<BatteryHealthTile capacity={91} cycles={210} />);
    expect(screen.getByText("Good \u00b7 210 cycles")).toBeInTheDocument();
    rerender(<BatteryHealthTile capacity={72} />);
    expect(screen.getByText("Weak")).toBeInTheDocument();
    rerender(<BatteryHealthTile capacity={55} />);
    expect(screen.getByText("Replace")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "55");
  });
});
describe("DeviceIdentifierRow", () => {
  it("shows only the last four", () => {
    render(<DeviceIdentifierRow device="Pixel 7" imeiLast4="4821" serialLast4="9F2A" />);
    expect(screen.getByText("IMEI ending 4821 \u00b7 serial ending 9F2A")).toBeInTheDocument();
  });
});
