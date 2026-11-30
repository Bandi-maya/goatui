import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  FragileItemFlagRow,
  KeyHandoverNoteCard,
  VehicleShipmentRow,
  PetMovePlanRow,
  SchoolTransferRow,
  PackingSuppliesRow,
  MailForwardingRow,
  SocietyNocRow,
  MeterReadingRow,
  JunkHaulRow,
  UnpackPriorityRow,
  NewAddressCard,
} from "../src";

describe("moving & relocation components", () => {
  it("FragileItemFlagRow toggles the flag", () => {
    const onFlag = vi.fn();
    render(<FragileItemFlagRow onFlag={onFlag} />);
    const btn = screen.getByRole("button", { name: /flag amma's brass lamp/i });
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Fragile")).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onFlag).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Fragile")).not.toBeInTheDocument();
  });

  it("KeyHandoverNoteCard lists handover details", () => {
    render(<KeyHandoverNoteCard />);
    expect(screen.getByText(/3 sets \+ terrace key/i)).toBeInTheDocument();
    expect(screen.getByText(/mr reddy/i)).toBeInTheDocument();
  });

  it("VehicleShipmentRow shows route and status", () => {
    render(<VehicleShipmentRow />);
    expect(screen.getByText(/hyderabad/i)).toBeInTheDocument();
    expect(screen.getByText(/in transit, arrives 2 jan/i)).toBeInTheDocument();
  });

  it("PetMovePlanRow counts ready steps", () => {
    render(<PetMovePlanRow />);
    expect(screen.getByText("2/3 ready")).toBeInTheDocument();
    expect(screen.getByText(/anti-nausea dose plan/i)).toBeInTheDocument();
  });

  it("SchoolTransferRow marks the current stage", () => {
    render(<SchoolTransferRow stage="issued" />);
    expect(screen.getByText("TC issued")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText(/sample public school/i)).toBeInTheDocument();
  });

  it("PackingSuppliesRow orders the kit once", () => {
    const onOrder = vi.fn();
    render(<PackingSuppliesRow onOrder={onOrder} />);
    expect(screen.getByText(/28 boxes/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /order kit/i }));
    expect(onOrder).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /ordered/i })).toBeDisabled();
  });

  it("MailForwardingRow extends the window", () => {
    render(<MailForwardingRow />);
    fireEvent.click(screen.getByRole("button", { name: /extend 3 months/i }));
    expect(screen.getByText(/extended to 30 jun/i)).toBeInTheDocument();
  });

  it("SocietyNocRow applies for the NOC", () => {
    const onApply = vi.fn();
    render(<SocietyNocRow onApply={onApply} />);
    fireEvent.click(screen.getByRole("button", { name: /^apply$/i }));
    expect(onApply).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/2 working days/i);
  });

  it("MeterReadingRow captures readings", () => {
    const onCapture = vi.fn();
    render(<MeterReadingRow onCapture={onCapture} />);
    const input = screen.getByLabelText(/electricity meter reading/i);
    fireEvent.change(input, { target: { value: "48213" } });
    fireEvent.blur(input);
    expect(onCapture).toHaveBeenCalledWith("elec", "48213");
    expect(screen.getByText("captured")).toBeInTheDocument();
  });

  it("JunkHaulRow books the pickup", () => {
    const onSchedule = vi.fn();
    render(<JunkHaulRow onSchedule={onSchedule} />);
    fireEvent.click(screen.getByRole("button", { name: /book pickup/i }));
    expect(onSchedule).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/pickup booked/i);
  });

  it("UnpackPriorityRow checks boxes off", () => {
    render(<UnpackPriorityRow />);
    fireEvent.click(screen.getByRole("button", { name: /first-night bag/i }));
    expect(screen.getByText(/1\/3 opened/i)).toBeInTheDocument();
  });

  it("NewAddressCard copies the address", () => {
    const onShare = vi.fn();
    render(<NewAddressCard onShare={onShare} />);
    fireEvent.click(screen.getByRole("button", { name: /copy address/i }));
    expect(onShare).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /copied/i })).toBeInTheDocument();
  });
});
