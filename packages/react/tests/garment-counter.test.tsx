import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GarmentFabricCareLabelRow } from "../src/components/garment-fabric-care-label-row";
import { GarmentZipRepairRow } from "../src/components/garment-zip-repair-row";
import { GarmentLiningCheckRow } from "../src/components/garment-lining-check-row";
import { GarmentPocketsEmptiedRow } from "../src/components/garment-pockets-emptied-row";
import { GarmentColourBleedTestRow } from "../src/components/garment-colour-bleed-test-row";
import { GarmentWaterproofReproofRow } from "../src/components/garment-waterproof-reproof-row";
import { GarmentLeatherSuedeSpecialistRow } from "../src/components/garment-leather-suede-specialist-row";
import { GarmentOccasionWearRow } from "../src/components/garment-occasion-wear-row";
import { GarmentCurtainCleanRow } from "../src/components/garment-curtain-clean-row";
import { GarmentCoatBeltReturnedRow } from "../src/components/garment-coat-belt-returned-row";
import { GarmentTagPhotoTakenRow } from "../src/components/garment-tag-photo-taken-row";
import { GarmentTrouserCreaseRow } from "../src/components/garment-trouser-crease-row";

describe("garment counter", () => {
  it("GarmentFabricCareLabelRow", () => {
    const { rerender } = render(<GarmentFabricCareLabelRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<GarmentFabricCareLabelRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("GarmentZipRepairRow", () => {
    const { rerender } = render(<GarmentZipRepairRow />);
    expect(screen.getByText("Not repaired")).toBeTruthy();
    rerender(<GarmentZipRepairRow repaired />);
    expect(screen.getByText("Repaired")).toBeTruthy();
  });
  it("GarmentLiningCheckRow", () => {
    const { rerender } = render(<GarmentLiningCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<GarmentLiningCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("GarmentPocketsEmptiedRow", () => {
    const { rerender } = render(<GarmentPocketsEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<GarmentPocketsEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
  it("GarmentColourBleedTestRow", () => {
    const { rerender } = render(<GarmentColourBleedTestRow />);
    expect(screen.getByText("To do")).toBeTruthy();
    rerender(<GarmentColourBleedTestRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("GarmentWaterproofReproofRow", () => {
    const { rerender } = render(<GarmentWaterproofReproofRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<GarmentWaterproofReproofRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("GarmentLeatherSuedeSpecialistRow", () => {
    const { rerender } = render(<GarmentLeatherSuedeSpecialistRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<GarmentLeatherSuedeSpecialistRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("GarmentOccasionWearRow", () => {
    const { rerender } = render(<GarmentOccasionWearRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<GarmentOccasionWearRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("GarmentCurtainCleanRow", () => {
    const { rerender } = render(<GarmentCurtainCleanRow />);
    expect(screen.getByText("Not received")).toBeTruthy();
    rerender(<GarmentCurtainCleanRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
  it("GarmentCoatBeltReturnedRow", () => {
    const { rerender } = render(<GarmentCoatBeltReturnedRow />);
    expect(screen.getByText("Held")).toBeTruthy();
    rerender(<GarmentCoatBeltReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("GarmentTagPhotoTakenRow", () => {
    const { rerender } = render(<GarmentTagPhotoTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<GarmentTagPhotoTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("GarmentTrouserCreaseRow", () => {
    const { rerender } = render(<GarmentTrouserCreaseRow />);
    expect(screen.getByText("Not pressed")).toBeTruthy();
    rerender(<GarmentTrouserCreaseRow pressed />);
    expect(screen.getByText("Pressed")).toBeTruthy();
  });
});
