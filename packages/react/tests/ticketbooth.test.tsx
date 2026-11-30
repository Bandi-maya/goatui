import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TicketboothClawMachineRow, TicketboothCoinChangerRow, TicketboothPrizeShelfRow, TicketboothHeightBoardRow, TicketboothRideRestraintRow, TicketboothWristbandRollRow, TicketboothWindGaugeRow, TicketboothDeckHoseRow, TicketboothBoothHeaterRow, TicketboothLifebuoyPostRow, TicketboothTurnstileArmRow, TicketboothBumperCarRow } from "../src";

describe("ticketbooth rows", () => {
  it("TicketboothClawMachineRow says Working or Faulty", () => {
    const { rerender } = render(<TicketboothClawMachineRow machine="Machine by the entrance" working />);
    expect(screen.getByText("Machine by the entrance")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<TicketboothClawMachineRow machine="Machine by the rail" working={false} />);
    expect(screen.getByText("Machine by the rail")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("TicketboothCoinChangerRow says Filled or Empty", () => {
    const { rerender } = render(<TicketboothCoinChangerRow changer="Changer at the arcade door" filled />);
    expect(screen.getByText("Changer at the arcade door")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<TicketboothCoinChangerRow changer="Changer at the cafe door" filled={false} />);
    expect(screen.getByText("Changer at the cafe door")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("TicketboothPrizeShelfRow says Dressed or Bare", () => {
    const { rerender } = render(<TicketboothPrizeShelfRow shelf="Shelf of plush toys" dressed />);
    expect(screen.getByText("Shelf of plush toys")).toBeInTheDocument();
    expect(screen.getByText("Dressed")).toBeInTheDocument();
    rerender(<TicketboothPrizeShelfRow shelf="Shelf of toy cars" dressed={false} />);
    expect(screen.getByText("Shelf of toy cars")).toBeInTheDocument();
    expect(screen.getByText("Bare")).toBeInTheDocument();
  });
  it("TicketboothHeightBoardRow says Mounted or Unmounted", () => {
    const { rerender } = render(<TicketboothHeightBoardRow board="Board at the carousel" mounted />);
    expect(screen.getByText("Board at the carousel")).toBeInTheDocument();
    expect(screen.getByText("Mounted")).toBeInTheDocument();
    rerender(<TicketboothHeightBoardRow board="Board at the log flume" mounted={false} />);
    expect(screen.getByText("Board at the log flume")).toBeInTheDocument();
    expect(screen.getByText("Unmounted")).toBeInTheDocument();
  });
  it("TicketboothRideRestraintRow says Inspected or Not inspected", () => {
    const { rerender } = render(<TicketboothRideRestraintRow restraint="Restraint on the swing ride" inspected />);
    expect(screen.getByText("Restraint on the swing ride")).toBeInTheDocument();
    expect(screen.getByText("Inspected")).toBeInTheDocument();
    rerender(<TicketboothRideRestraintRow restraint="Restraint on the pirate ship" inspected={false} />);
    expect(screen.getByText("Restraint on the pirate ship")).toBeInTheDocument();
    expect(screen.getByText("Not inspected")).toBeInTheDocument();
  });
  it("TicketboothWristbandRollRow says Stocked or Short", () => {
    const { rerender } = render(<TicketboothWristbandRollRow wristbands="Roll of green bands" stocked />);
    expect(screen.getByText("Roll of green bands")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<TicketboothWristbandRollRow wristbands="Roll of orange bands" stocked={false} />);
    expect(screen.getByText("Roll of orange bands")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("TicketboothWindGaugeRow says Calm or Gusty", () => {
    const { rerender } = render(<TicketboothWindGaugeRow gauge="Gauge at the pier head" calm />);
    expect(screen.getByText("Gauge at the pier head")).toBeInTheDocument();
    expect(screen.getByText("Calm")).toBeInTheDocument();
    rerender(<TicketboothWindGaugeRow gauge="Gauge at the pier gate" calm={false} />);
    expect(screen.getByText("Gauge at the pier gate")).toBeInTheDocument();
    expect(screen.getByText("Gusty")).toBeInTheDocument();
  });
  it("TicketboothDeckHoseRow says Rinsed or Unrinsed", () => {
    const { rerender } = render(<TicketboothDeckHoseRow hose="Hose at the north deck" rinsed />);
    expect(screen.getByText("Hose at the north deck")).toBeInTheDocument();
    expect(screen.getByText("Rinsed")).toBeInTheDocument();
    rerender(<TicketboothDeckHoseRow hose="Hose at the south deck" rinsed={false} />);
    expect(screen.getByText("Hose at the south deck")).toBeInTheDocument();
    expect(screen.getByText("Unrinsed")).toBeInTheDocument();
  });
  it("TicketboothBoothHeaterRow says On or Off", () => {
    const { rerender } = render(<TicketboothBoothHeaterRow heater="Heater in booth one" heaterOn />);
    expect(screen.getByText("Heater in booth one")).toBeInTheDocument();
    expect(screen.getByText("On")).toBeInTheDocument();
    rerender(<TicketboothBoothHeaterRow heater="Heater in booth two" heaterOn={false} />);
    expect(screen.getByText("Heater in booth two")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("TicketboothLifebuoyPostRow says Present or Missing", () => {
    const { rerender } = render(<TicketboothLifebuoyPostRow lifebuoy="Post at the ladder" present />);
    expect(screen.getByText("Post at the ladder")).toBeInTheDocument();
    expect(screen.getByText("Present")).toBeInTheDocument();
    rerender(<TicketboothLifebuoyPostRow lifebuoy="Post at the end rail" present={false} />);
    expect(screen.getByText("Post at the end rail")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("TicketboothTurnstileArmRow says Free or Jammed", () => {
    const { rerender } = render(<TicketboothTurnstileArmRow turnstile="Turnstile on the left" free />);
    expect(screen.getByText("Turnstile on the left")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
    rerender(<TicketboothTurnstileArmRow turnstile="Turnstile on the right" free={false} />);
    expect(screen.getByText("Turnstile on the right")).toBeInTheDocument();
    expect(screen.getByText("Jammed")).toBeInTheDocument();
  });
  it("TicketboothBumperCarRow says Charged or Flat", () => {
    const { rerender } = render(<TicketboothBumperCarRow car="Car number four" charged />);
    expect(screen.getByText("Car number four")).toBeInTheDocument();
    expect(screen.getByText("Charged")).toBeInTheDocument();
    rerender(<TicketboothBumperCarRow car="Car number nine" charged={false} />);
    expect(screen.getByText("Car number nine")).toBeInTheDocument();
    expect(screen.getByText("Flat")).toBeInTheDocument();
  });
});
