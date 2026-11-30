import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { StitchFabricYardageRow } from "../src/components/stitch-fabric-yardage-row";
import { StitchButtonChoiceRow } from "../src/components/stitch-button-choice-row";
import { StitchPatternPickRow } from "../src/components/stitch-pattern-pick-row";
import { StitchSwatchMailRow } from "../src/components/stitch-swatch-mail-row";
import { StitchCuffStyleRow } from "../src/components/stitch-cuff-style-row";
import { StitchLapelStyleRow } from "../src/components/stitch-lapel-style-row";
import { StitchVentStyleRow } from "../src/components/stitch-vent-style-row";
import { StitchPocketStyleRow } from "../src/components/stitch-pocket-style-row";
import { StitchWaistbandRow } from "../src/components/stitch-waistband-row";
import { StitchClothSourceRow } from "../src/components/stitch-cloth-source-row";
import { StitchHandFinishRow } from "../src/components/stitch-hand-finish-row";
import { StitchStyleBoardRow } from "../src/components/stitch-style-board-row";

describe("tailor and dressmaker order UI", () => {
  it("StitchFabricYardageRow picks a garment", () => {
    render(<StitchFabricYardageRow />);
    fireEvent.click(screen.getByRole("button", { name: "Dress" }));
    expect(screen.getByRole("status").textContent).toMatch(/full skirt/i);
  });

  it("StitchButtonChoiceRow picks a button", () => {
    render(<StitchButtonChoiceRow />);
    fireEvent.click(screen.getByRole("button", { name: /mother of pearl/i }));
    expect(screen.getByRole("status").textContent).toMatch(/spares sewn into the inside seam/i);
  });

  it("StitchPatternPickRow picks a pattern", () => {
    render(<StitchPatternPickRow />);
    fireEvent.click(screen.getByRole("button", { name: /chore jacket/i }));
    expect(screen.getByRole("status").textContent).toMatch(/off the shelf and onto the table/i);
  });

  it("StitchSwatchMailRow posts the swatches", () => {
    render(<StitchSwatchMailRow />);
    fireEvent.click(screen.getByRole("button", { name: /post the swatches/i }));
    expect(screen.getByRole("status").textContent).toMatch(/second post Thursday/i);
  });

  it("StitchCuffStyleRow picks a cuff", () => {
    render(<StitchCuffStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Cocktail" }));
    expect(screen.getByRole("status").textContent).toMatch(/match the collar/i);
  });

  it("StitchLapelStyleRow picks a lapel", () => {
    render(<StitchLapelStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Shawl" }));
    expect(screen.getByRole("status").textContent).toMatch(/set by hand/i);
  });

  it("StitchVentStyleRow picks none", () => {
    render(<StitchVentStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: "None" }));
    expect(screen.getByRole("status").textContent).toMatch(/best standing/i);
  });

  it("StitchPocketStyleRow picks patch", () => {
    render(<StitchPocketStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Patch" }));
    expect(screen.getByRole("status").textContent).toMatch(/casual look/i);
  });

  it("StitchWaistbandRow picks belt loops", () => {
    render(<StitchWaistbandRow />);
    fireEvent.click(screen.getByRole("button", { name: /belt loops/i }));
    expect(screen.getByRole("status").textContent).toMatch(/room for your own belt/i);
  });

  it("StitchClothSourceRow picks bring your own", () => {
    render(<StitchClothSourceRow />);
    fireEvent.click(screen.getByRole("button", { name: /bring your own/i }));
    expect(screen.getByRole("status").textContent).toMatch(/check the length and the shrink/i);
  });

  it("StitchHandFinishRow adds hand finishing", () => {
    render(<StitchHandFinishRow />);
    fireEvent.click(screen.getByRole("button", { name: /add hand finishing/i }));
    expect(screen.getByRole("status").textContent).toMatch(/bench card/i);
  });

  it("StitchStyleBoardRow pins a look", () => {
    render(<StitchStyleBoardRow />);
    fireEvent.click(screen.getByRole("button", { name: /pin a look/i }));
    expect(screen.getByRole("status").textContent).toMatch(/3 looks pinned/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(StitchFabricYardageRow),
        React.createElement(StitchButtonChoiceRow),
        React.createElement(StitchPatternPickRow),
        React.createElement(StitchSwatchMailRow),
        React.createElement(StitchCuffStyleRow),
        React.createElement(StitchLapelStyleRow),
        React.createElement(StitchVentStyleRow),
        React.createElement(StitchPocketStyleRow),
        React.createElement(StitchWaistbandRow),
        React.createElement(StitchClothSourceRow),
        React.createElement(StitchHandFinishRow),
        React.createElement(StitchStyleBoardRow)
      )
    );
    expect(html).toMatch(/Fabric yardage/);
    expect(html).toMatch(/Buttons/);
    expect(html).toMatch(/The pattern/);
    expect(html).toMatch(/Swatches by post/);
    expect(html).toMatch(/Cuffs/);
    expect(html).toMatch(/Lapels/);
    expect(html).toMatch(/Vents/);
    expect(html).toMatch(/Pockets/);
    expect(html).toMatch(/Waistband/);
    expect(html).toMatch(/The cloth/);
    expect(html).toMatch(/Hand finishing/);
    expect(html).toMatch(/style board/i);
  });
});
