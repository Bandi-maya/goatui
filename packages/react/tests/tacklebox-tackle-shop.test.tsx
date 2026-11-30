import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TackleboxRodSectionsCheckedRow } from "../src/components/tacklebox-rod-sections-checked-row";
import { TackleboxReelSpooledRow } from "../src/components/tacklebox-reel-spooled-row";
import { TackleboxLineStrengthMatchedRow } from "../src/components/tacklebox-line-strength-matched-row";
import { TackleboxHooksSizedRow } from "../src/components/tacklebox-hooks-sized-row";
import { TackleboxBaitChilledRow } from "../src/components/tacklebox-bait-chilled-row";
import { TackleboxLureColourPickedRow } from "../src/components/tacklebox-lure-colour-picked-row";
import { TackleboxWeightsPackedRow } from "../src/components/tacklebox-weights-packed-row";
import { TackleboxRodLicenceCheckedRow } from "../src/components/tacklebox-rod-licence-checked-row";
import { TackleboxLandingNetFittedRow } from "../src/components/tacklebox-landing-net-fitted-row";
import { TackleboxTraysFilledRow } from "../src/components/tacklebox-trays-filled-row";
import { TackleboxKnotShownRow } from "../src/components/tacklebox-knot-shown-row";
import { TackleboxTideTimesGivenRow } from "../src/components/tacklebox-tide-times-given-row";

describe("tackle shop", () => {
  it("TackleboxRodSectionsCheckedRow", () => {
    const { rerender } = render(<TackleboxRodSectionsCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<TackleboxRodSectionsCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("TackleboxReelSpooledRow", () => {
    const { rerender } = render(<TackleboxReelSpooledRow />);
    expect(screen.getByText("Not spooled")).toBeTruthy();
    rerender(<TackleboxReelSpooledRow spooled />);
    expect(screen.getByText("Spooled")).toBeTruthy();
  });
  it("TackleboxLineStrengthMatchedRow", () => {
    const { rerender } = render(<TackleboxLineStrengthMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<TackleboxLineStrengthMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("TackleboxHooksSizedRow", () => {
    const { rerender } = render(<TackleboxHooksSizedRow />);
    expect(screen.getByText("Not sized")).toBeTruthy();
    rerender(<TackleboxHooksSizedRow sized />);
    expect(screen.getByText("Sized")).toBeTruthy();
  });
  it("TackleboxBaitChilledRow", () => {
    const { rerender } = render(<TackleboxBaitChilledRow />);
    expect(screen.getByText("Not chilled")).toBeTruthy();
    rerender(<TackleboxBaitChilledRow chilled />);
    expect(screen.getByText("Chilled")).toBeTruthy();
  });
  it("TackleboxLureColourPickedRow", () => {
    const { rerender } = render(<TackleboxLureColourPickedRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<TackleboxLureColourPickedRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("TackleboxWeightsPackedRow", () => {
    const { rerender } = render(<TackleboxWeightsPackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<TackleboxWeightsPackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("TackleboxRodLicenceCheckedRow", () => {
    const { rerender } = render(<TackleboxRodLicenceCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<TackleboxRodLicenceCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("TackleboxLandingNetFittedRow", () => {
    const { rerender } = render(<TackleboxLandingNetFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<TackleboxLandingNetFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("TackleboxTraysFilledRow", () => {
    const { rerender } = render(<TackleboxTraysFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<TackleboxTraysFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("TackleboxKnotShownRow", () => {
    const { rerender } = render(<TackleboxKnotShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<TackleboxKnotShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("TackleboxTideTimesGivenRow", () => {
    const { rerender } = render(<TackleboxTideTimesGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<TackleboxTideTimesGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
