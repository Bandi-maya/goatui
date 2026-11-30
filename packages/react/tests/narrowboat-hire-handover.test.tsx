import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { NarrowboatLifejacketsFittedRow } from "../src/components/narrowboat-lifejackets-fitted-row";
import { NarrowboatTillerDemonstratedRow } from "../src/components/narrowboat-tiller-demonstrated-row";
import { NarrowboatWindlassHandedRow } from "../src/components/narrowboat-windlass-handed-row";
import { NarrowboatMooringRopesCoiledRow } from "../src/components/narrowboat-mooring-ropes-coiled-row";
import { NarrowboatLockEtiquetteExplainedRow } from "../src/components/narrowboat-lock-etiquette-explained-row";
import { NarrowboatWaterTankFilledRow } from "../src/components/narrowboat-water-tank-filled-row";
import { NarrowboatGasValveShownRow } from "../src/components/narrowboat-gas-valve-shown-row";
import { NarrowboatBilgeCheckedRow } from "../src/components/narrowboat-bilge-checked-row";
import { NarrowboatHeatingDemonstratedRow } from "../src/components/narrowboat-heating-demonstrated-row";
import { NarrowboatPumpOutBookedRow } from "../src/components/narrowboat-pump-out-booked-row";
import { NarrowboatReturnTimeAgreedRow } from "../src/components/narrowboat-return-time-agreed-row";
import { NarrowboatMooringPinsCountedRow } from "../src/components/narrowboat-mooring-pins-counted-row";

describe("canal narrowboat hire handover desk", () => {
  it("NarrowboatLifejacketsFittedRow", () => {
    const { rerender } = render(<NarrowboatLifejacketsFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<NarrowboatLifejacketsFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("NarrowboatTillerDemonstratedRow", () => {
    const { rerender } = render(<NarrowboatTillerDemonstratedRow />);
    expect(screen.getByText("Not demonstrated")).toBeTruthy();
    rerender(<NarrowboatTillerDemonstratedRow demonstrated />);
    expect(screen.getByText("Demonstrated")).toBeTruthy();
  });
  it("NarrowboatWindlassHandedRow", () => {
    const { rerender } = render(<NarrowboatWindlassHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<NarrowboatWindlassHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("NarrowboatMooringRopesCoiledRow", () => {
    const { rerender } = render(<NarrowboatMooringRopesCoiledRow />);
    expect(screen.getByText("Not coiled")).toBeTruthy();
    rerender(<NarrowboatMooringRopesCoiledRow coiled />);
    expect(screen.getByText("Coiled")).toBeTruthy();
  });
  it("NarrowboatLockEtiquetteExplainedRow", () => {
    const { rerender } = render(<NarrowboatLockEtiquetteExplainedRow />);
    expect(screen.getByText("Not explained")).toBeTruthy();
    rerender(<NarrowboatLockEtiquetteExplainedRow explained />);
    expect(screen.getByText("Explained")).toBeTruthy();
  });
  it("NarrowboatWaterTankFilledRow", () => {
    const { rerender } = render(<NarrowboatWaterTankFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<NarrowboatWaterTankFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("NarrowboatGasValveShownRow", () => {
    const { rerender } = render(<NarrowboatGasValveShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<NarrowboatGasValveShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("NarrowboatBilgeCheckedRow", () => {
    const { rerender } = render(<NarrowboatBilgeCheckedRow />);
    expect(screen.getByText("Bilge not checked")).toBeTruthy();
    rerender(<NarrowboatBilgeCheckedRow bilgeChecked />);
    expect(screen.getByText("Bilge checked")).toBeTruthy();
  });
  it("NarrowboatHeatingDemonstratedRow", () => {
    const { rerender } = render(<NarrowboatHeatingDemonstratedRow />);
    expect(screen.getByText("Heating not shown")).toBeTruthy();
    rerender(<NarrowboatHeatingDemonstratedRow heatingShown />);
    expect(screen.getByText("Heating shown")).toBeTruthy();
  });
  it("NarrowboatPumpOutBookedRow", () => {
    const { rerender } = render(<NarrowboatPumpOutBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<NarrowboatPumpOutBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("NarrowboatReturnTimeAgreedRow", () => {
    const { rerender } = render(<NarrowboatReturnTimeAgreedRow />);
    expect(screen.getByText("Not agreed")).toBeTruthy();
    rerender(<NarrowboatReturnTimeAgreedRow agreed />);
    expect(screen.getByText("Agreed")).toBeTruthy();
  });
  it("NarrowboatMooringPinsCountedRow", () => {
    const { rerender } = render(<NarrowboatMooringPinsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<NarrowboatMooringPinsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
});
