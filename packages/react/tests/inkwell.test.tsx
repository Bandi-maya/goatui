import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { InkwellSkinPrepRow } from "../src/components/inkwell-skin-prep-row";
import { InkwellStencilPlaceRow } from "../src/components/inkwell-stencil-place-row";
import { InkwellStationWrapRow } from "../src/components/inkwell-station-wrap-row";
import { InkwellInkCapRow } from "../src/components/inkwell-ink-cap-row";
import { InkwellMachineSetupRow } from "../src/components/inkwell-machine-setup-row";
import { InkwellShadingStyleRow } from "../src/components/inkwell-shading-style-row";
import { InkwellFlashSheetRow } from "../src/components/inkwell-flash-sheet-row";
import { InkwellPlacementRow } from "../src/components/inkwell-placement-row";
import { InkwellDesignSizeRow } from "../src/components/inkwell-design-size-row";
import { InkwellLineworkRow } from "../src/components/inkwell-linework-row";
import { InkwellSecondSkinRow } from "../src/components/inkwell-second-skin-row";
import { InkwellAftercareNoteRow } from "../src/components/inkwell-aftercare-note-row";

describe("tattoo studio UI", () => {
  it("InkwellSkinPrepRow marks the skin prepped", () => {
    render(<InkwellSkinPrepRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it prepped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/stencil will sit first time/i);
  });

  it("InkwellStencilPlaceRow marks the stencil placed", () => {
    render(<InkwellStencilPlaceRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it placed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/purple lines are the map/i);
  });

  it("InkwellStationWrapRow marks the station wrapped", () => {
    render(<InkwellStationWrapRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it wrapped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/clean field/i);
  });

  it("InkwellInkCapRow marks the caps poured", () => {
    render(<InkwellInkCapRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them poured/i }));
    expect(screen.getByRole("status").textContent).toMatch(/one white for the highlights/i);
  });

  it("InkwellMachineSetupRow picks the shader", () => {
    render(<InkwellMachineSetupRow />);
    fireEvent.click(screen.getByRole("button", { name: /shader/i }));
    expect(screen.getByRole("status").textContent).toMatch(/softer hit/i);
  });

  it("InkwellShadingStyleRow picks stipple", () => {
    render(<InkwellShadingStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: /stipple/i }));
    expect(screen.getByRole("status").textContent).toMatch(/dot by dot/i);
  });

  it("InkwellFlashSheetRow picks the dagger", () => {
    render(<InkwellFlashSheetRow />);
    fireEvent.click(screen.getByRole("button", { name: /dagger/i }));
    expect(screen.getByRole("status").textContent).toMatch(/old school/i);
  });

  it("InkwellPlacementRow picks the ankle", () => {
    render(<InkwellPlacementRow />);
    fireEvent.click(screen.getByRole("button", { name: /ankle/i }));
    expect(screen.getByRole("status").textContent).toMatch(/shoes rub/i);
  });

  it("InkwellDesignSizeRow picks coin-sized", () => {
    render(<InkwellDesignSizeRow />);
    fireEvent.click(screen.getByRole("button", { name: /coin-sized/i }));
    expect(screen.getByRole("status").textContent).toMatch(/three lines/i);
  });

  it("InkwellLineworkRow marks the linework done", () => {
    render(<InkwellLineworkRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it lined/i }));
    expect(screen.getByRole("status").textContent).toMatch(/shading can start/i);
  });

  it("InkwellSecondSkinRow marks the wrap on", () => {
    render(<InkwellSecondSkinRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it wrapped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/heals under its own roof/i);
  });

  it("InkwellAftercareNoteRow marks aftercare explained", () => {
    render(<InkwellAftercareNoteRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it explained/i }));
    expect(screen.getByRole("status").textContent).toMatch(/card is in the bag/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <InkwellSkinPrepRow />
        <InkwellStencilPlaceRow />
        <InkwellStationWrapRow />
        <InkwellInkCapRow />
        <InkwellMachineSetupRow />
        <InkwellShadingStyleRow />
        <InkwellFlashSheetRow />
        <InkwellPlacementRow />
        <InkwellDesignSizeRow />
        <InkwellLineworkRow />
        <InkwellSecondSkinRow />
        <InkwellAftercareNoteRow />
      </>
    );
    expect(html).toContain("Skin prep");
    expect(html).toContain("The stencil");
    expect(html).toContain("Station wrap");
    expect(html).toContain("Ink caps");
    expect(html).toContain("Machine setup");
    expect(html).toContain("Shading");
    expect(html).toContain("Flash sheet");
    expect(html).toContain("Placement");
    expect(html).toContain("Size");
    expect(html).toContain("Linework");
    expect(html).toContain("The wrap");
    expect(html).toContain("Aftercare");
  });
});
