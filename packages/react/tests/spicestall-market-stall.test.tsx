import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SpicestallSacksOpenedRow } from "../src/components/spicestall-sacks-opened-row";
import { SpicestallHeatScaleCardsProppedRow } from "../src/components/spicestall-heat-scale-cards-propped-row";
import { SpicestallMixesBlendedRow } from "../src/components/spicestall-mixes-blended-row";
import { SpicestallJarLidsTightenedRow } from "../src/components/spicestall-jar-lids-tightened-row";
import { SpicestallGrinderFilledRow } from "../src/components/spicestall-grinder-filled-row";
import { SpicestallSaffronTubesShelvedRow } from "../src/components/spicestall-saffron-tubes-shelved-row";
import { SpicestallMortarPestleCleanedRow } from "../src/components/spicestall-mortar-pestle-cleaned-row";
import { SpicestallSeedsToastedRow } from "../src/components/spicestall-seeds-toasted-row";
import { SpicestallCinnamonSticksBundledRow } from "../src/components/spicestall-cinnamon-sticks-bundled-row";
import { SpicestallCurryLeavesMistedRow } from "../src/components/spicestall-curry-leaves-misted-row";
import { SpicestallScentJarsSetRow } from "../src/components/spicestall-scent-jars-set-row";
import { SpicestallRecipeCardsFannedRow } from "../src/components/spicestall-recipe-cards-fanned-row";

describe("windscreen repair workshop desk", () => {
  it("SpicestallSacksOpenedRow", () => {
    const { rerender } = render(<SpicestallSacksOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<SpicestallSacksOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("SpicestallHeatScaleCardsProppedRow", () => {
    const { rerender } = render(<SpicestallHeatScaleCardsProppedRow />);
    expect(screen.getByText("Not propped")).toBeTruthy();
    rerender(<SpicestallHeatScaleCardsProppedRow propped />);
    expect(screen.getByText("Propped")).toBeTruthy();
  });
  it("SpicestallMixesBlendedRow", () => {
    const { rerender } = render(<SpicestallMixesBlendedRow />);
    expect(screen.getByText("Not blended")).toBeTruthy();
    rerender(<SpicestallMixesBlendedRow blended />);
    expect(screen.getByText("Blended")).toBeTruthy();
  });
  it("SpicestallJarLidsTightenedRow", () => {
    const { rerender } = render(<SpicestallJarLidsTightenedRow />);
    expect(screen.getByText("Not tightened")).toBeTruthy();
    rerender(<SpicestallJarLidsTightenedRow tightened />);
    expect(screen.getByText("Tightened")).toBeTruthy();
  });
  it("SpicestallGrinderFilledRow", () => {
    const { rerender } = render(<SpicestallGrinderFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<SpicestallGrinderFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("SpicestallSaffronTubesShelvedRow", () => {
    const { rerender } = render(<SpicestallSaffronTubesShelvedRow />);
    expect(screen.getByText("Not shelved")).toBeTruthy();
    rerender(<SpicestallSaffronTubesShelvedRow shelved />);
    expect(screen.getByText("Shelved")).toBeTruthy();
  });
  it("SpicestallMortarPestleCleanedRow", () => {
    const { rerender } = render(<SpicestallMortarPestleCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<SpicestallMortarPestleCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("SpicestallSeedsToastedRow", () => {
    const { rerender } = render(<SpicestallSeedsToastedRow />);
    expect(screen.getByText("Not toasted")).toBeTruthy();
    rerender(<SpicestallSeedsToastedRow toasted />);
    expect(screen.getByText("Toasted")).toBeTruthy();
  });
  it("SpicestallCinnamonSticksBundledRow", () => {
    const { rerender } = render(<SpicestallCinnamonSticksBundledRow />);
    expect(screen.getByText("Not bundled")).toBeTruthy();
    rerender(<SpicestallCinnamonSticksBundledRow bundled />);
    expect(screen.getByText("Bundled")).toBeTruthy();
  });
  it("SpicestallCurryLeavesMistedRow", () => {
    const { rerender } = render(<SpicestallCurryLeavesMistedRow />);
    expect(screen.getByText("Not misted")).toBeTruthy();
    rerender(<SpicestallCurryLeavesMistedRow misted />);
    expect(screen.getByText("Misted")).toBeTruthy();
  });
  it("SpicestallScentJarsSetRow", () => {
    const { rerender } = render(<SpicestallScentJarsSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<SpicestallScentJarsSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("SpicestallRecipeCardsFannedRow", () => {
    const { rerender } = render(<SpicestallRecipeCardsFannedRow />);
    expect(screen.getByText("Not fanned out")).toBeTruthy();
    rerender(<SpicestallRecipeCardsFannedRow fanned />);
    expect(screen.getByText("Fanned out")).toBeTruthy();
  });
});
