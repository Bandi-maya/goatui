import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DispatchBoardLane } from "../src/components/dispatch-board-lane";
import { DriverStatusChipRow } from "../src/components/driver-status-chip-row";
import { VehicleMaintenanceDueCard } from "../src/components/vehicle-maintenance-due-card";
import { DeliveryProofCaptureCard } from "../src/components/delivery-proof-capture-card";
import { RouteStopReorderList } from "../src/components/route-stop-reorder-list";
import { WarehouseBinTile } from "../src/components/warehouse-bin-tile";
import { InventoryLevelBar } from "../src/components/inventory-level-bar";
import { ShipmentExceptionBanner } from "../src/components/shipment-exception-banner";
import { LoadCapacityGauge } from "../src/components/load-capacity-gauge";
import { DockAppointmentSlot } from "../src/components/dock-appointment-slot";
import { BarcodeScanResultRow } from "../src/components/barcode-scan-result-row";
import { ReturnsProcessingStepCard } from "../src/components/returns-processing-step-card";


describe("DriverStatusChipRow", () => {
  it("selects a driver", () => {
    const onSelect = vi.fn();
    render(<DriverStatusChipRow activeId="d1" onSelect={onSelect} />);
    expect(screen.getByText("4h 10m left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Sana/ }));
    expect(onSelect).toHaveBeenCalledWith("d2");
  });
});

describe("VehicleMaintenanceDueCard", () => {
  it("shows distance left and schedules", () => {
    const onSchedule = vi.fn();
    render(<VehicleMaintenanceDueCard onSchedule={onSchedule} />);
    expect(screen.getByText("1,250 km left")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Schedule service" }));
    expect(onSchedule).toHaveBeenCalledTimes(1);
  });
});

describe("DeliveryProofCaptureCard", () => {
  it("needs proof plus recipient before submit", () => {
    const onSubmit = vi.fn();
    render(<DeliveryProofCaptureCard onSubmit={onSubmit} />);
    expect(screen.getByRole("button", { name: "Submit proof" })).toBeDisabled();
    fireEvent.click(screen.getByTestId("pod-photo"));
    fireEvent.change(screen.getByLabelText("Received by"), { target: { value: "Ritu" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit proof" }));
    expect(onSubmit).toHaveBeenCalledWith({ hasPhoto: true, hasSignature: false, recipient: "Ritu" });
  });
});



describe("InventoryLevelBar", () => {
  it("shows reorder CTA only below the reorder point", () => {
    const onReorder = vi.fn();
    const { rerender } = render(<InventoryLevelBar onHand={320} onReorder={onReorder} />);
    expect(screen.queryByRole("button", { name: "Reorder" })).not.toBeInTheDocument();
    rerender(<InventoryLevelBar onHand={200} onReorder={onReorder} />);
    fireEvent.click(screen.getByRole("button", { name: "Reorder" }));
    expect(onReorder).toHaveBeenCalledTimes(1);
  });
});

describe("ShipmentExceptionBanner", () => {
  it("fires kind-specific actions and dismisses", () => {
    const onPrimary = vi.fn();
    const onDismiss = vi.fn();
    render(<ShipmentExceptionBanner kind="customs" onPrimary={onPrimary} onDismiss={onDismiss} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Upload documents" }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss exception" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

describe("LoadCapacityGauge", () => {
  it("shows percent and warns near the limit", () => {
    render(<LoadCapacityGauge usedKg={612} maxKg={750} />);
    expect(screen.getByText("82%")).toBeInTheDocument();
    expect(screen.getByText(/612 \/ 750 kg/)).toBeInTheDocument();
    expect(screen.getByText("Rear axle")).toBeInTheDocument();
  });
});


describe("BarcodeScanResultRow", () => {
  it("confirms a match and offers rescan on a miss", () => {
    const onConfirm = vi.fn();
    const onRescan = vi.fn();
    const { rerender } = render(<BarcodeScanResultRow onConfirm={onConfirm} onRescan={onRescan} />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<BarcodeScanResultRow matched={false} onConfirm={onConfirm} onRescan={onRescan} />);
    expect(screen.getByText("No item matches this code")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Rescan/ }));
    expect(onRescan).toHaveBeenCalledTimes(1);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("opens a job and flags over-capacity", () => {
    const onOpenJob = vi.fn();
    render(<DispatchBoardLane capacity={2} onOpenJob={onOpenJob} />);
    expect(screen.getByText("3/2")).toBeInTheDocument();
    expect(screen.getByText(/Over lane capacity/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /LD-4821/ }));
    expect(onOpenJob).toHaveBeenCalledWith("j1");
  });

  it("moves a stop down and reports the order", () => {
    const onReorder = vi.fn();
    render(<RouteStopReorderList onReorder={onReorder} />);
    fireEvent.click(screen.getByRole("button", { name: "Move Stop 1 down" }));
    expect(onReorder).toHaveBeenCalledWith(["s1", "s3", "s2", "s4"]);
    expect(screen.getByRole("button", { name: "Move Depot up" })).toBeDisabled();
  });

  it("shows occupancy and selects", () => {
    const onSelect = vi.fn();
    render(<WarehouseBinTile onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Bin A-04-12, 18 of 24 items" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/18\/24/)).toBeInTheDocument();
  });

  it("books then checks in", () => {
    const onBook = vi.fn();
    const onCheckIn = vi.fn();
    render(<DockAppointmentSlot onBook={onBook} onCheckIn={onCheckIn} />);
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(onBook).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /Check in/ }));
    expect(onCheckIn).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
  });

  it("records a decision and allows undo", async () => {
    const onDecide = vi.fn();
    render(<ReturnsProcessingStepCard onDecide={onDecide} />);
    fireEvent.click(screen.getByRole("button", { name: /Refurbish/ }));
    expect(onDecide).toHaveBeenCalledWith("refurbish");
    await waitFor(() => expect(screen.getByText("Marked for refurbish")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    await waitFor(() => expect(screen.getByRole("button", { name: /Restock/ })).toBeInTheDocument());
  });
});
