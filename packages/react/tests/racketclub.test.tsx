import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RacketclubCourtFloorRow, RacketclubShuttleTubeRow, RacketclubGripTapeRow, RacketclubBallBoxRow, RacketclubNetTensionRow, RacketclubScoreboardRow, RacketclubRestringTagRow, RacketclubLeagueSheetRow, RacketclubVendingFridgeRow, RacketclubWaterCoolerRow, RacketclubLockerCoinRow, RacketclubCourtDoorRow } from "../src";

describe("racketclub rows", () => {
  it("RacketclubCourtFloorRow says Dry or Wet", () => {
    const { rerender } = render(<RacketclubCourtFloorRow floor="Floor of court one" dry />);
    expect(screen.getByText("Floor of court one")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<RacketclubCourtFloorRow floor="Floor of court two" dry={false} />);
    expect(screen.getByText("Floor of court two")).toBeInTheDocument();
    expect(screen.getByText("Wet")).toBeInTheDocument();
  });
  it("RacketclubShuttleTubeRow says Stocked or Short", () => {
    const { rerender } = render(<RacketclubShuttleTubeRow shuttles="Tubes at the front desk" stocked />);
    expect(screen.getByText("Tubes at the front desk")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<RacketclubShuttleTubeRow shuttles="Tubes in the store room" stocked={false} />);
    expect(screen.getByText("Tubes in the store room")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("RacketclubGripTapeRow says Stocked or Low", () => {
    const { rerender } = render(<RacketclubGripTapeRow grips="Grips in the white box" stocked />);
    expect(screen.getByText("Grips in the white box")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<RacketclubGripTapeRow grips="Grips in the blue box" stocked={false} />);
    expect(screen.getByText("Grips in the blue box")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("RacketclubBallBoxRow says Counted or Not counted", () => {
    const { rerender } = render(<RacketclubBallBoxRow balls="Balls for court three" counted />);
    expect(screen.getByText("Balls for court three")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<RacketclubBallBoxRow balls="Balls for court four" counted={false} />);
    expect(screen.getByText("Balls for court four")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("RacketclubNetTensionRow says Checked or Not checked", () => {
    const { rerender } = render(<RacketclubNetTensionRow net="Net on court five" checked />);
    expect(screen.getByText("Net on court five")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<RacketclubNetTensionRow net="Net on court six" checked={false} />);
    expect(screen.getByText("Net on court six")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("RacketclubScoreboardRow says Reset or Not reset", () => {
    const { rerender } = render(<RacketclubScoreboardRow board="Board by court one" reset />);
    expect(screen.getByText("Board by court one")).toBeInTheDocument();
    expect(screen.getByText("Reset")).toBeInTheDocument();
    rerender(<RacketclubScoreboardRow board="Board by court two" reset={false} />);
    expect(screen.getByText("Board by court two")).toBeInTheDocument();
    expect(screen.getByText("Not reset")).toBeInTheDocument();
  });
  it("RacketclubRestringTagRow says Collected or Waiting", () => {
    const { rerender } = render(<RacketclubRestringTagRow racket="Racket for member 57" collected />);
    expect(screen.getByText("Racket for member 57")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<RacketclubRestringTagRow racket="Racket for member 92" collected={false} />);
    expect(screen.getByText("Racket for member 92")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("RacketclubLeagueSheetRow says Posted or Not posted", () => {
    const { rerender } = render(<RacketclubLeagueSheetRow league="Sheet for the Monday league" posted />);
    expect(screen.getByText("Sheet for the Monday league")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<RacketclubLeagueSheetRow league="Sheet for the Friday league" posted={false} />);
    expect(screen.getByText("Sheet for the Friday league")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
  it("RacketclubVendingFridgeRow says Full or Low", () => {
    const { rerender } = render(<RacketclubVendingFridgeRow drinks="Fridge by the lobby" full />);
    expect(screen.getByText("Fridge by the lobby")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<RacketclubVendingFridgeRow drinks="Fridge by the cafe" full={false} />);
    expect(screen.getByText("Fridge by the cafe")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("RacketclubWaterCoolerRow says Filled or Empty", () => {
    const { rerender } = render(<RacketclubWaterCoolerRow cooler="Cooler on the ground floor" filled />);
    expect(screen.getByText("Cooler on the ground floor")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<RacketclubWaterCoolerRow cooler="Cooler on the upper floor" filled={false} />);
    expect(screen.getByText("Cooler on the upper floor")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("RacketclubLockerCoinRow says Returned or Not returned", () => {
    const { rerender } = render(<RacketclubLockerCoinRow coin="Coin from locker 14" returned />);
    expect(screen.getByText("Coin from locker 14")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<RacketclubLockerCoinRow coin="Coin from locker 22" returned={false} />);
    expect(screen.getByText("Coin from locker 22")).toBeInTheDocument();
    expect(screen.getByText("Not returned")).toBeInTheDocument();
  });
  it("RacketclubCourtDoorRow says Closed or Ajar", () => {
    const { rerender } = render(<RacketclubCourtDoorRow door="Door of court seven" closed />);
    expect(screen.getByText("Door of court seven")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<RacketclubCourtDoorRow door="Door of court eight" closed={false} />);
    expect(screen.getByText("Door of court eight")).toBeInTheDocument();
    expect(screen.getByText("Ajar")).toBeInTheDocument();
  });
});
