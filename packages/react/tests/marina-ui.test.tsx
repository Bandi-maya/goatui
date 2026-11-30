import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  BerthAssignmentRow,
  TideWindowTile,
  BilgePumpCheckRow,
  ShorePowerConnectionRow,
  HoldingTankPumpoutRow,
  DockCartAvailabilityRow,
  VhfChannelNoticeRow,
  MastHeightBridgeRow,
  AnchorWatchAlarmRow,
  CraneHaulOutRow,
  FreshWaterFillRow,
  MarinaPatrolLogRow,
} from "../src";

describe("boat and marina berth management UI", () => {
  it("BerthAssignmentRow accepts the berth", () => {
    render(<BerthAssignmentRow />);
    expect(screen.getByText("Berth B-14")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /accept this berth/i }));
    expect(screen.getByText(/opens the gate/i)).toBeInTheDocument();
  });

  it("TideWindowTile shows both tides and the best window", () => {
    render(<TideWindowTile />);
    expect(screen.getByText("9:42 AM")).toBeInTheDocument();
    expect(screen.getByText("3:55 PM")).toBeInTheDocument();
    expect(screen.getByText(/leave between 8 and 10 am/i)).toBeInTheDocument();
  });

  it("BilgePumpCheckRow logs a dry check", () => {
    const onCheck = vi.fn();
    render(<BilgePumpCheckRow onCheck={onCheck} />);
    fireEvent.click(screen.getByRole("button", { name: /dry, pump tested/i }));
    expect(onCheck).toHaveBeenCalledWith(true);
    expect(screen.getByText(/cast off when ready/i)).toBeInTheDocument();
  });

  it("ShorePowerConnectionRow unplugs", () => {
    render(<ShorePowerConnectionRow />);
    expect(screen.getByText(/drawing 4 a/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: /shore power connected/i }));
    expect(screen.getByText(/fridge is on battery/i)).toBeInTheDocument();
  });

  it("HoldingTankPumpoutRow pumps out", () => {
    render(<HoldingTankPumpoutRow />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "65");
    fireEvent.click(screen.getByRole("button", { name: /log a pump-out/i }));
    expect(screen.getByText(/in the boat record/i)).toBeInTheDocument();
  });

  it("DockCartAvailabilityRow takes and returns a cart", () => {
    render(<DockCartAvailabilityRow />);
    expect(screen.getByText(/4 of 4 free/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /take a cart/i }));
    expect(screen.getByText(/3 of 4 free/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /return the cart/i }));
    expect(screen.getByText(/4 of 4 free/i)).toBeInTheDocument();
  });

  it("VhfChannelNoticeRow saves the channel", () => {
    render(<VhfChannelNoticeRow />);
    expect(screen.getByText(/16 is hailing and distress only/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /got it/i }));
    expect(screen.getByText(/monitor 68/i)).toBeInTheDocument();
  });

  it("MastHeightBridgeRow notes the clearance", () => {
    render(<MastHeightBridgeRow />);
    expect(screen.getByText(/3.8 m to spare/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /note it/i }));
    expect(screen.getByText(/check the tide/i)).toBeInTheDocument();
  });

  it("AnchorWatchAlarmRow arms the circle", () => {
    const onChange = vi.fn();
    render(<AnchorWatchAlarmRow onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: /anchor watch alarm/i }));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText(/leaves the circle/i)).toBeInTheDocument();
  });

  it("CraneHaulOutRow confirms the lift", () => {
    render(<CraneHaulOutRow />);
    expect(screen.getByText(/mark the strap points/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /confirm the lift/i }));
    expect(screen.getByText(/20 minutes early/i)).toBeInTheDocument();
  });

  it("FreshWaterFillRow fills the tanks", () => {
    render(<FreshWaterFillRow />);
    expect(screen.getByText("Half")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark as filled/i }));
    expect(screen.getByText(/four days of careful use/i)).toBeInTheDocument();
  });

  it("MarinaPatrolLogRow reports to the patrol", () => {
    render(<MarinaPatrolLogRow />);
    expect(screen.getByText(/all quiet/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /report something odd/i }));
    expect(screen.getByText(/swings by on the next round/i)).toBeInTheDocument();
  });
});
