import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CobblerHeelReplacedRow } from "../src/components/cobbler-heel-replaced-row";
import { CobblerSoleStitchedRow } from "../src/components/cobbler-sole-stitched-row";
import { CobblerResoleJobRow } from "../src/components/cobbler-resole-job-row";
import { CobblerPolishShineRow } from "../src/components/cobbler-polish-shine-row";
import { CobblerLaceReplacedRow } from "../src/components/cobbler-lace-replaced-row";
import { CobblerInsoleFittedRow } from "../src/components/cobbler-insole-fitted-row";
import { CobblerLeatherConditionedRow } from "../src/components/cobbler-leather-conditioned-row";
import { CobblerKeyCutRow } from "../src/components/cobbler-key-cut-row";
import { CobblerStretchFittedRow } from "../src/components/cobbler-stretch-fitted-row";
import { CobblerRepairTagRow } from "../src/components/cobbler-repair-tag-row";
import { CobblerRepairQuoteRow } from "../src/components/cobbler-repair-quote-row";
import { CobblerWaterproofSprayRow } from "../src/components/cobbler-waterproof-spray-row";

describe("vet clinic visit", () => {
  it("CobblerHeelReplacedRow", () => {
    const { rerender } = render(<CobblerHeelReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<CobblerHeelReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("CobblerSoleStitchedRow", () => {
    const { rerender } = render(<CobblerSoleStitchedRow />);
    expect(screen.getByText("Not stitched")).toBeTruthy();
    rerender(<CobblerSoleStitchedRow stitched />);
    expect(screen.getByText("Stitched")).toBeTruthy();
  });
  it("CobblerResoleJobRow", () => {
    const { rerender } = render(<CobblerResoleJobRow />);
    expect(screen.getByText("In progress")).toBeTruthy();
    rerender(<CobblerResoleJobRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("CobblerPolishShineRow", () => {
    const { rerender } = render(<CobblerPolishShineRow />);
    expect(screen.getByText("Not polished")).toBeTruthy();
    rerender(<CobblerPolishShineRow polished />);
    expect(screen.getByText("Polished")).toBeTruthy();
  });
  it("CobblerLaceReplacedRow", () => {
    const { rerender } = render(<CobblerLaceReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<CobblerLaceReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("CobblerInsoleFittedRow", () => {
    const { rerender } = render(<CobblerInsoleFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<CobblerInsoleFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("CobblerLeatherConditionedRow", () => {
    const { rerender } = render(<CobblerLeatherConditionedRow />);
    expect(screen.getByText("Not conditioned")).toBeTruthy();
    rerender(<CobblerLeatherConditionedRow conditioned />);
    expect(screen.getByText("Conditioned")).toBeTruthy();
  });
  it("CobblerKeyCutRow", () => {
    const { rerender } = render(<CobblerKeyCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<CobblerKeyCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("CobblerStretchFittedRow", () => {
    const { rerender } = render(<CobblerStretchFittedRow />);
    expect(screen.getByText("Not stretched")).toBeTruthy();
    rerender(<CobblerStretchFittedRow stretched />);
    expect(screen.getByText("Stretched")).toBeTruthy();
  });
  it("CobblerRepairTagRow", () => {
    const { rerender } = render(<CobblerRepairTagRow />);
    expect(screen.getByText("Not tagged")).toBeTruthy();
    rerender(<CobblerRepairTagRow tagged />);
    expect(screen.getByText("Tagged")).toBeTruthy();
  });
  it("CobblerRepairQuoteRow", () => {
    const { rerender } = render(<CobblerRepairQuoteRow />);
    expect(screen.getByText("Not agreed")).toBeTruthy();
    rerender(<CobblerRepairQuoteRow agreed />);
    expect(screen.getByText("Agreed")).toBeTruthy();
  });
  it("CobblerWaterproofSprayRow", () => {
    const { rerender } = render(<CobblerWaterproofSprayRow />);
    expect(screen.getByText("Not sprayed")).toBeTruthy();
    rerender(<CobblerWaterproofSprayRow sprayed />);
    expect(screen.getByText("Sprayed")).toBeTruthy();
  });
});
