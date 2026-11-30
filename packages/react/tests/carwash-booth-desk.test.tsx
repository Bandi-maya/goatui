import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CarwashPressureRinseDoneRow } from "../src/components/carwash-pressure-rinse-done-row";
import { CarwashFoamAppliedRow } from "../src/components/carwash-foam-applied-row";
import { CarwashWheelsBrushedRow } from "../src/components/carwash-wheels-brushed-row";
import { CarwashTwoBucketsFilledRow } from "../src/components/carwash-two-buckets-filled-row";
import { CarwashWindowsSqueegeedRow } from "../src/components/carwash-windows-squeegeed-row";
import { CarwashMatsShakenRow } from "../src/components/carwash-mats-shaken-row";
import { CarwashInteriorVacuumedRow } from "../src/components/carwash-interior-vacuumed-row";
import { CarwashTyreShineAppliedRow } from "../src/components/carwash-tyre-shine-applied-row";
import { CarwashDoorShutsWipedRow } from "../src/components/carwash-door-shuts-wiped-row";
import { CarwashAirFreshenerHungRow } from "../src/components/carwash-air-freshener-hung-row";
import { CarwashTowelsSwappedRow } from "../src/components/carwash-towels-swapped-row";
import { CarwashDrainGrateClearedRow } from "../src/components/carwash-drain-grate-cleared-row";

describe("hand car wash booth desk", () => {
  it("CarwashPressureRinseDoneRow", () => {
    const { rerender } = render(<CarwashPressureRinseDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<CarwashPressureRinseDoneRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("CarwashFoamAppliedRow", () => {
    const { rerender } = render(<CarwashFoamAppliedRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<CarwashFoamAppliedRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
  it("CarwashWheelsBrushedRow", () => {
    const { rerender } = render(<CarwashWheelsBrushedRow />);
    expect(screen.getByText("Not brushed")).toBeTruthy();
    rerender(<CarwashWheelsBrushedRow brushed />);
    expect(screen.getByText("Brushed")).toBeTruthy();
  });
  it("CarwashTwoBucketsFilledRow", () => {
    const { rerender } = render(<CarwashTwoBucketsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<CarwashTwoBucketsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("CarwashWindowsSqueegeedRow", () => {
    const { rerender } = render(<CarwashWindowsSqueegeedRow />);
    expect(screen.getByText("Not squeegeed")).toBeTruthy();
    rerender(<CarwashWindowsSqueegeedRow squeegeed />);
    expect(screen.getByText("Squeegeed")).toBeTruthy();
  });
  it("CarwashMatsShakenRow", () => {
    const { rerender } = render(<CarwashMatsShakenRow />);
    expect(screen.getByText("Not shaken")).toBeTruthy();
    rerender(<CarwashMatsShakenRow shaken />);
    expect(screen.getByText("Shaken")).toBeTruthy();
  });
  it("CarwashInteriorVacuumedRow", () => {
    const { rerender } = render(<CarwashInteriorVacuumedRow />);
    expect(screen.getByText("Not vacuumed")).toBeTruthy();
    rerender(<CarwashInteriorVacuumedRow vacuumed />);
    expect(screen.getByText("Vacuumed")).toBeTruthy();
  });
  it("CarwashTyreShineAppliedRow", () => {
    const { rerender } = render(<CarwashTyreShineAppliedRow />);
    expect(screen.getByText("Not applied")).toBeTruthy();
    rerender(<CarwashTyreShineAppliedRow applied />);
    expect(screen.getByText("Applied")).toBeTruthy();
  });
  it("CarwashDoorShutsWipedRow", () => {
    const { rerender } = render(<CarwashDoorShutsWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<CarwashDoorShutsWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("CarwashAirFreshenerHungRow", () => {
    const { rerender } = render(<CarwashAirFreshenerHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<CarwashAirFreshenerHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("CarwashTowelsSwappedRow", () => {
    const { rerender } = render(<CarwashTowelsSwappedRow />);
    expect(screen.getByText("Not swapped")).toBeTruthy();
    rerender(<CarwashTowelsSwappedRow swapped />);
    expect(screen.getByText("Swapped")).toBeTruthy();
  });
  it("CarwashDrainGrateClearedRow", () => {
    const { rerender } = render(<CarwashDrainGrateClearedRow />);
    expect(screen.getByText("Not cleared")).toBeTruthy();
    rerender(<CarwashDrainGrateClearedRow cleared />);
    expect(screen.getByText("Cleared")).toBeTruthy();
  });
});
