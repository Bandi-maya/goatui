import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SundialTelescopeCoverRow, SundialEyepieceCaseRow, SundialLensClothRow, SundialSkyChartRow, SundialDomeShutterRow, SundialRedTorchRow, SundialCloudLogbookRow, SundialShadowPlateRow, SundialStepStoolRow, SundialGuideLeafletRow, SundialMoonModelRow, SundialKioskPadlockRow } from "../src";

describe("sundial rows", () => {
  it("SundialTelescopeCoverRow says Covered or Uncovered", () => {
    const { rerender } = render(<SundialTelescopeCoverRow telescope="Telescope in the dome" covered />);
    expect(screen.getByText("Telescope in the dome")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<SundialTelescopeCoverRow telescope="Telescope on the lawn" covered={false} />);
    expect(screen.getByText("Telescope on the lawn")).toBeInTheDocument();
    expect(screen.getByText("Uncovered")).toBeInTheDocument();
  });
  it("SundialEyepieceCaseRow says Stored or Out", () => {
    const { rerender } = render(<SundialEyepieceCaseRow eyepieces="Case of wide eyepieces" stored />);
    expect(screen.getByText("Case of wide eyepieces")).toBeInTheDocument();
    expect(screen.getByText("Stored")).toBeInTheDocument();
    rerender(<SundialEyepieceCaseRow eyepieces="Case of narrow eyepieces" stored={false} />);
    expect(screen.getByText("Case of narrow eyepieces")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
  });
  it("SundialLensClothRow says Fresh or Used", () => {
    const { rerender } = render(<SundialLensClothRow cloth="Cloth in the blue pouch" fresh />);
    expect(screen.getByText("Cloth in the blue pouch")).toBeInTheDocument();
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    rerender(<SundialLensClothRow cloth="Cloth in the grey pouch" fresh={false} />);
    expect(screen.getByText("Cloth in the grey pouch")).toBeInTheDocument();
    expect(screen.getByText("Used")).toBeInTheDocument();
  });
  it("SundialSkyChartRow says Pinned or Unpinned", () => {
    const { rerender } = render(<SundialSkyChartRow chart="Chart for the summer sky" pinned />);
    expect(screen.getByText("Chart for the summer sky")).toBeInTheDocument();
    expect(screen.getByText("Pinned")).toBeInTheDocument();
    rerender(<SundialSkyChartRow chart="Chart for the winter sky" pinned={false} />);
    expect(screen.getByText("Chart for the winter sky")).toBeInTheDocument();
    expect(screen.getByText("Unpinned")).toBeInTheDocument();
  });
  it("SundialDomeShutterRow says Rolled back or Closed", () => {
    const { rerender } = render(<SundialDomeShutterRow shutter="Shutter on the main dome" rolledBack />);
    expect(screen.getByText("Shutter on the main dome")).toBeInTheDocument();
    expect(screen.getByText("Rolled back")).toBeInTheDocument();
    rerender(<SundialDomeShutterRow shutter="Shutter on the small dome" rolledBack={false} />);
    expect(screen.getByText("Shutter on the small dome")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("SundialRedTorchRow says Dimmed or Bright", () => {
    const { rerender } = render(<SundialRedTorchRow torch="Torch at the door" dimmed />);
    expect(screen.getByText("Torch at the door")).toBeInTheDocument();
    expect(screen.getByText("Dimmed")).toBeInTheDocument();
    rerender(<SundialRedTorchRow torch="Torch at the telescope" dimmed={false} />);
    expect(screen.getByText("Torch at the telescope")).toBeInTheDocument();
    expect(screen.getByText("Bright")).toBeInTheDocument();
  });
  it("SundialCloudLogbookRow says Written or Blank", () => {
    const { rerender } = render(<SundialCloudLogbookRow logbook="Logbook page for Monday" written />);
    expect(screen.getByText("Logbook page for Monday")).toBeInTheDocument();
    expect(screen.getByText("Written")).toBeInTheDocument();
    rerender(<SundialCloudLogbookRow logbook="Logbook page for Tuesday" written={false} />);
    expect(screen.getByText("Logbook page for Tuesday")).toBeInTheDocument();
    expect(screen.getByText("Blank")).toBeInTheDocument();
  });
  it("SundialShadowPlateRow says Aligned or Off", () => {
    const { rerender } = render(<SundialShadowPlateRow plate="Plate on the south wall" aligned />);
    expect(screen.getByText("Plate on the south wall")).toBeInTheDocument();
    expect(screen.getByText("Aligned")).toBeInTheDocument();
    rerender(<SundialShadowPlateRow plate="Plate on the garden wall" aligned={false} />);
    expect(screen.getByText("Plate on the garden wall")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("SundialStepStoolRow says Out or Away", () => {
    const { rerender } = render(<SundialStepStoolRow stool="Stool by the eyepiece" out />);
    expect(screen.getByText("Stool by the eyepiece")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
    rerender(<SundialStepStoolRow stool="Stool by the door" out={false} />);
    expect(screen.getByText("Stool by the door")).toBeInTheDocument();
    expect(screen.getByText("Away")).toBeInTheDocument();
  });
  it("SundialGuideLeafletRow says Restocked or Gone", () => {
    const { rerender } = render(<SundialGuideLeafletRow leaflets="Leaflets on the sun trail" restocked />);
    expect(screen.getByText("Leaflets on the sun trail")).toBeInTheDocument();
    expect(screen.getByText("Restocked")).toBeInTheDocument();
    rerender(<SundialGuideLeafletRow leaflets="Leaflets on the star trail" restocked={false} />);
    expect(screen.getByText("Leaflets on the star trail")).toBeInTheDocument();
    expect(screen.getByText("Gone")).toBeInTheDocument();
  });
  it("SundialMoonModelRow says Standing or Fallen", () => {
    const { rerender } = render(<SundialMoonModelRow model="Model on the plinth" standing />);
    expect(screen.getByText("Model on the plinth")).toBeInTheDocument();
    expect(screen.getByText("Standing")).toBeInTheDocument();
    rerender(<SundialMoonModelRow model="Model by the bench" standing={false} />);
    expect(screen.getByText("Model by the bench")).toBeInTheDocument();
    expect(screen.getByText("Fallen")).toBeInTheDocument();
  });
  it("SundialKioskPadlockRow says Locked or Unlocked", () => {
    const { rerender } = render(<SundialKioskPadlockRow padlock="Padlock on the front hatch" locked />);
    expect(screen.getByText("Padlock on the front hatch")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    rerender(<SundialKioskPadlockRow padlock="Padlock on the side hatch" locked={false} />);
    expect(screen.getByText("Padlock on the side hatch")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
  });
});
