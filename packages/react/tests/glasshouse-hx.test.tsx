import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GlasshouseFurnaceTempRow, GlasshouseGatherRow, GlasshousePuntyRow, GlasshouseAnnealerRow, GlasshouseColourFritRow, GlasshouseBenchJackRow, GlasshouseCulletBinRow, GlasshousePieceCollectRow, GlasshouseMoldHeatRow, GlasshouseBlowpipeRow, GlasshouseVentRow, GlasshouseTakeHomeRow } from "../src";

describe("glasshouse rows", () => {
  it("GlasshouseFurnaceTempRow says At temperature or Cooling", () => {
    const { rerender } = render(<GlasshouseFurnaceTempRow furnace="Furnace A" atTemperature />);
    expect(screen.getByText("Furnace A")).toBeInTheDocument();
    expect(screen.getByText("At temperature")).toBeInTheDocument();
    rerender(<GlasshouseFurnaceTempRow furnace="Furnace B" atTemperature={false} />);
    expect(screen.getByText("Furnace B")).toBeInTheDocument();
    expect(screen.getByText("Cooling")).toBeInTheDocument();
  });
  it("GlasshouseGatherRow says Gathered or Not gathered", () => {
    const { rerender } = render(<GlasshouseGatherRow gather="Small gather" gathered />);
    expect(screen.getByText("Small gather")).toBeInTheDocument();
    expect(screen.getByText("Gathered")).toBeInTheDocument();
    rerender(<GlasshouseGatherRow gather="Large gather" gathered={false} />);
    expect(screen.getByText("Large gather")).toBeInTheDocument();
    expect(screen.getByText("Not gathered")).toBeInTheDocument();
  });
  it("GlasshousePuntyRow says Attached or Detached", () => {
    const { rerender } = render(<GlasshousePuntyRow punty="Punty rod 2" attached />);
    expect(screen.getByText("Punty rod 2")).toBeInTheDocument();
    expect(screen.getByText("Attached")).toBeInTheDocument();
    rerender(<GlasshousePuntyRow punty="Punty rod 5" attached={false} />);
    expect(screen.getByText("Punty rod 5")).toBeInTheDocument();
    expect(screen.getByText("Detached")).toBeInTheDocument();
  });
  it("GlasshouseAnnealerRow says Loaded or Not loaded", () => {
    const { rerender } = render(<GlasshouseAnnealerRow annealer="Annealer shelf 1" loaded />);
    expect(screen.getByText("Annealer shelf 1")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<GlasshouseAnnealerRow annealer="Annealer shelf 3" loaded={false} />);
    expect(screen.getByText("Annealer shelf 3")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("GlasshouseColourFritRow says Rolled or Not rolled", () => {
    const { rerender } = render(<GlasshouseColourFritRow frit="Frit in amber" rolled />);
    expect(screen.getByText("Frit in amber")).toBeInTheDocument();
    expect(screen.getByText("Rolled")).toBeInTheDocument();
    rerender(<GlasshouseColourFritRow frit="Frit in teal" rolled={false} />);
    expect(screen.getByText("Frit in teal")).toBeInTheDocument();
    expect(screen.getByText("Not rolled")).toBeInTheDocument();
  });
  it("GlasshouseBenchJackRow says Ready or Not ready", () => {
    const { rerender } = render(<GlasshouseBenchJackRow jack="Bench 1 jack" ready />);
    expect(screen.getByText("Bench 1 jack")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    rerender(<GlasshouseBenchJackRow jack="Bench 2 jack" ready={false} />);
    expect(screen.getByText("Bench 2 jack")).toBeInTheDocument();
    expect(screen.getByText("Not ready")).toBeInTheDocument();
  });
  it("GlasshouseCulletBinRow says Emptied or Not emptied", () => {
    const { rerender } = render(<GlasshouseCulletBinRow cullet="Cullet bin by the door" emptied />);
    expect(screen.getByText("Cullet bin by the door")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<GlasshouseCulletBinRow cullet="Cullet bin by the bench" emptied={false} />);
    expect(screen.getByText("Cullet bin by the bench")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("GlasshousePieceCollectRow says Collected or Waiting", () => {
    const { rerender } = render(<GlasshousePieceCollectRow piece="Piece 31, small bowl" collected />);
    expect(screen.getByText("Piece 31, small bowl")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<GlasshousePieceCollectRow piece="Piece 32, tall vase" collected={false} />);
    expect(screen.getByText("Piece 32, tall vase")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("GlasshouseMoldHeatRow says Preheated or Cold", () => {
    const { rerender } = render(<GlasshouseMoldHeatRow mold="Ribbed mold" preheated />);
    expect(screen.getByText("Ribbed mold")).toBeInTheDocument();
    expect(screen.getByText("Preheated")).toBeInTheDocument();
    rerender(<GlasshouseMoldHeatRow mold="Smooth mold" preheated={false} />);
    expect(screen.getByText("Smooth mold")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });
  it("GlasshouseBlowpipeRow says Warmed or Cold", () => {
    const { rerender } = render(<GlasshouseBlowpipeRow pipe="Blowpipe 4" warmed />);
    expect(screen.getByText("Blowpipe 4")).toBeInTheDocument();
    expect(screen.getByText("Warmed")).toBeInTheDocument();
    rerender(<GlasshouseBlowpipeRow pipe="Blowpipe 6" warmed={false} />);
    expect(screen.getByText("Blowpipe 6")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });
  it("GlasshouseVentRow says Running or Off", () => {
    const { rerender } = render(<GlasshouseVentRow vent="Vent over furnace" running />);
    expect(screen.getByText("Vent over furnace")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<GlasshouseVentRow vent="Vent over bench" running={false} />);
    expect(screen.getByText("Vent over bench")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("GlasshouseTakeHomeRow says Wrapped or Not wrapped", () => {
    const { rerender } = render(<GlasshouseTakeHomeRow gift="Ornament for Sam" wrapped />);
    expect(screen.getByText("Ornament for Sam")).toBeInTheDocument();
    expect(screen.getByText("Wrapped")).toBeInTheDocument();
    rerender(<GlasshouseTakeHomeRow gift="Paperweight for Lee" wrapped={false} />);
    expect(screen.getByText("Paperweight for Lee")).toBeInTheDocument();
    expect(screen.getByText("Not wrapped")).toBeInTheDocument();
  });
});
