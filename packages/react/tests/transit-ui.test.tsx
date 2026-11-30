import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  LineStatusChip, FareCapProgressTileCatalog as FareCapProgressTile,
  LiftStatusRow,
  CrowdingLevelChip,
  ContactlessTapInRow,
  DelayRepayClaimRow,
  QuietCarriageRow,
  BikeCarriageCheckRow,
  TransferWindowTile,
  ServiceFrequencyTile,
  RailReplacementBusRow,
  FareZonePickerRow,
} from "../src";

describe("public transport transit app UI", () => {
  it("LineStatusChip opens the delay detail", () => {
    render(<LineStatusChip />);
    fireEvent.click(screen.getByRole("button", { name: /bakerloo: minor delays/i }));
    expect(screen.getByText(/taken out of service/i)).toBeInTheDocument();
  });

  it("FareCapProgressTile charges journeys up to the cap", () => {
    const onCharge = vi.fn();
    render(<FareCapProgressTile onCharge={onCharge} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "75");
    fireEvent.click(screen.getByRole("button", { name: /add a \$1.05 journey/i }));
    expect(onCharge).toHaveBeenCalledWith(7.45);
    fireEvent.click(screen.getByRole("button", { name: /add a \$1.05 journey/i }));
    expect(screen.getByText(/cap reached/i)).toBeInTheDocument();
  });

  it("LiftStatusRow turns the notification on", () => {
    const onNotify = vi.fn();
    render(<LiftStatusRow onNotify={onNotify} />);
    fireEvent.click(screen.getByRole("button", { name: /notify when fixed/i }));
    expect(onNotify).toHaveBeenCalled();
    expect(screen.getByText(/the moment it is back/i)).toBeInTheDocument();
  });

  it("CrowdingLevelChip opens the crowding detail", () => {
    render(<CrowdingLevelChip />);
    fireEvent.click(screen.getByRole("button", { name: /bus 24: standing/i }));
    expect(screen.getByText(/thins out after sample road/i)).toBeInTheDocument();
  });

  it("ContactlessTapInRow taps in and out", () => {
    const onTap = vi.fn();
    render(<ContactlessTapInRow onTap={onTap} />);
    fireEvent.click(screen.getByRole("button", { name: /tap in/i }));
    expect(onTap).toHaveBeenCalledWith(true);
    expect(screen.getByText(/remember to tap out/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /tap out/i }));
    expect(onTap).toHaveBeenCalledWith(false);
    expect(screen.getByText(/charged \$2.80/i)).toBeInTheDocument();
  });

  it("DelayRepayClaimRow submits the claim", () => {
    const onClaim = vi.fn();
    render(<DelayRepayClaimRow onClaim={onClaim} />);
    fireEvent.click(screen.getByRole("button", { name: /claim the refund/i }));
    expect(onClaim).toHaveBeenCalled();
    expect(screen.getByText(/within 5 working days/i)).toBeInTheDocument();
  });

  it("QuietCarriageRow switches reminders off", () => {
    const onChange = vi.fn();
    render(<QuietCarriageRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: /quiet carriage reminders/i }));
    expect(onChange).toHaveBeenCalledWith(false);
    expect(screen.getByText(/the rules still apply/i)).toBeInTheDocument();
  });

  it("BikeCarriageCheckRow flips the verdict at peak", () => {
    const onChange = vi.fn();
    render(<BikeCarriageCheckRow onChange={onChange} />);
    expect(screen.getByText(/bikes go free/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: /travelling at peak times/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/next bike-friendly service/i)).toBeInTheDocument();
  });

  it("TransferWindowTile shows the change route", () => {
    render(<TransferWindowTile />);
    expect(screen.getByText("Comfortable")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /show the route/i }));
    expect(screen.getByText(/lift to the overground/i)).toBeInTheDocument();
  });

  it("ServiceFrequencyTile swaps peak and off-peak", () => {
    const onChange = vi.fn();
    render(<ServiceFrequencyTile onChange={onChange} />);
    expect(screen.getByText("every 4 min")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /off-peak/i }));
    expect(onChange).toHaveBeenCalledWith(false);
    expect(screen.getByText("every 8 min")).toBeInTheDocument();
  });

  it("RailReplacementBusRow acknowledges the closure", () => {
    const onAcknowledge = vi.fn();
    render(<RailReplacementBusRow onAcknowledge={onAcknowledge} />);
    fireEvent.click(screen.getByRole("button", { name: /got it/i }));
    expect(onAcknowledge).toHaveBeenCalled();
    expect(screen.getByText(/leave 20 minutes earlier/i)).toBeInTheDocument();
  });

  it("FareZonePickerRow steps zones and reprices", () => {
    const onChange = vi.fn();
    render(<FareZonePickerRow onChange={onChange} />);
    expect(screen.getByText("Zones 1-2")).toBeInTheDocument();
    expect(screen.getByText(/\$6.10 a day/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /more zones/i }));
    expect(onChange).toHaveBeenCalledWith(3, 7.4);
    expect(screen.getByText("Zones 1-3")).toBeInTheDocument();
  });
});
