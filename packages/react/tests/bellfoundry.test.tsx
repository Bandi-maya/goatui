import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BellfoundryCrucibleRow, BellfoundryMouldFlaskRow, BellfoundrySandBinRow, BellfoundryLadleRow, BellfoundryClapperRow, BellfoundryYokeRow, BellfoundryPatternBoardRow, BellfoundryToneChartRow, BellfoundryFurnaceVentRow, BellfoundryIngotRackRow, BellfoundryHeatGloveRow, BellfoundrySlagBucketRow } from "../src";

describe("bellfoundry rows", () => {
  it("BellfoundryCrucibleRow says Preheated or Cold", () => {
    const { rerender } = render(<BellfoundryCrucibleRow crucible="Crucible at furnace one" preheated />);
    expect(screen.getByText("Crucible at furnace one")).toBeInTheDocument();
    expect(screen.getByText("Preheated")).toBeInTheDocument();
    rerender(<BellfoundryCrucibleRow crucible="Crucible at furnace two" preheated={false} />);
    expect(screen.getByText("Crucible at furnace two")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });
  it("BellfoundryMouldFlaskRow says Clamped or Unclamped", () => {
    const { rerender } = render(<BellfoundryMouldFlaskRow flask="Flask for the large bell" clamped />);
    expect(screen.getByText("Flask for the large bell")).toBeInTheDocument();
    expect(screen.getByText("Clamped")).toBeInTheDocument();
    rerender(<BellfoundryMouldFlaskRow flask="Flask for the small bell" clamped={false} />);
    expect(screen.getByText("Flask for the small bell")).toBeInTheDocument();
    expect(screen.getByText("Unclamped")).toBeInTheDocument();
  });
  it("BellfoundrySandBinRow says Sieved or Unsieved", () => {
    const { rerender } = render(<BellfoundrySandBinRow sand="Bin of green sand" sieved />);
    expect(screen.getByText("Bin of green sand")).toBeInTheDocument();
    expect(screen.getByText("Sieved")).toBeInTheDocument();
    rerender(<BellfoundrySandBinRow sand="Bin of loam sand" sieved={false} />);
    expect(screen.getByText("Bin of loam sand")).toBeInTheDocument();
    expect(screen.getByText("Unsieved")).toBeInTheDocument();
  });
  it("BellfoundryLadleRow says Dried or Damp", () => {
    const { rerender } = render(<BellfoundryLadleRow ladle="Ladle on the left rail" dried />);
    expect(screen.getByText("Ladle on the left rail")).toBeInTheDocument();
    expect(screen.getByText("Dried")).toBeInTheDocument();
    rerender(<BellfoundryLadleRow ladle="Ladle on the right rail" dried={false} />);
    expect(screen.getByText("Ladle on the right rail")).toBeInTheDocument();
    expect(screen.getByText("Damp")).toBeInTheDocument();
  });
  it("BellfoundryClapperRow says Attached or Detached", () => {
    const { rerender } = render(<BellfoundryClapperRow clapper="Clapper for the tenor" attached />);
    expect(screen.getByText("Clapper for the tenor")).toBeInTheDocument();
    expect(screen.getByText("Attached")).toBeInTheDocument();
    rerender(<BellfoundryClapperRow clapper="Clapper for the treble" attached={false} />);
    expect(screen.getByText("Clapper for the treble")).toBeInTheDocument();
    expect(screen.getByText("Detached")).toBeInTheDocument();
  });
  it("BellfoundryYokeRow says Bolted or Loose", () => {
    const { rerender } = render(<BellfoundryYokeRow yoke="Yoke of the oak frame" bolted />);
    expect(screen.getByText("Yoke of the oak frame")).toBeInTheDocument();
    expect(screen.getByText("Bolted")).toBeInTheDocument();
    rerender(<BellfoundryYokeRow yoke="Yoke of the ash frame" bolted={false} />);
    expect(screen.getByText("Yoke of the ash frame")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("BellfoundryPatternBoardRow says Waxed or Unwaxed", () => {
    const { rerender } = render(<BellfoundryPatternBoardRow board="Board for the profile" waxed />);
    expect(screen.getByText("Board for the profile")).toBeInTheDocument();
    expect(screen.getByText("Waxed")).toBeInTheDocument();
    rerender(<BellfoundryPatternBoardRow board="Board for the crown" waxed={false} />);
    expect(screen.getByText("Board for the crown")).toBeInTheDocument();
    expect(screen.getByText("Unwaxed")).toBeInTheDocument();
  });
  it("BellfoundryToneChartRow says Logged or Not logged", () => {
    const { rerender } = render(<BellfoundryToneChartRow chart="Chart for the first cast" logged />);
    expect(screen.getByText("Chart for the first cast")).toBeInTheDocument();
    expect(screen.getByText("Logged")).toBeInTheDocument();
    rerender(<BellfoundryToneChartRow chart="Chart for the second cast" logged={false} />);
    expect(screen.getByText("Chart for the second cast")).toBeInTheDocument();
    expect(screen.getByText("Not logged")).toBeInTheDocument();
  });
  it("BellfoundryFurnaceVentRow says Open or Shut", () => {
    const { rerender } = render(<BellfoundryFurnaceVentRow vent="Vent above furnace one" ventOpen />);
    expect(screen.getByText("Vent above furnace one")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<BellfoundryFurnaceVentRow vent="Vent above furnace two" ventOpen={false} />);
    expect(screen.getByText("Vent above furnace two")).toBeInTheDocument();
    expect(screen.getByText("Shut")).toBeInTheDocument();
  });
  it("BellfoundryIngotRackRow says Weighed or Not weighed", () => {
    const { rerender } = render(<BellfoundryIngotRackRow ingots="Rack of copper ingots" weighed />);
    expect(screen.getByText("Rack of copper ingots")).toBeInTheDocument();
    expect(screen.getByText("Weighed")).toBeInTheDocument();
    rerender(<BellfoundryIngotRackRow ingots="Rack of tin ingots" weighed={false} />);
    expect(screen.getByText("Rack of tin ingots")).toBeInTheDocument();
    expect(screen.getByText("Not weighed")).toBeInTheDocument();
  });
  it("BellfoundryHeatGloveRow says Dry or Wet", () => {
    const { rerender } = render(<BellfoundryHeatGloveRow gloves="Gloves on the first peg" dry />);
    expect(screen.getByText("Gloves on the first peg")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<BellfoundryHeatGloveRow gloves="Gloves on the second peg" dry={false} />);
    expect(screen.getByText("Gloves on the second peg")).toBeInTheDocument();
    expect(screen.getByText("Wet")).toBeInTheDocument();
  });
  it("BellfoundrySlagBucketRow says Emptied or Full", () => {
    const { rerender } = render(<BellfoundrySlagBucketRow bucket="Bucket by the pit" emptied />);
    expect(screen.getByText("Bucket by the pit")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<BellfoundrySlagBucketRow bucket="Bucket by the door" emptied={false} />);
    expect(screen.getByText("Bucket by the door")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
});
