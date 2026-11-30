import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrimworkHeadBlockRow, BrimworkFeltBodyRow, BrimworkBlockingRow, BrimworkBrimWireRow, BrimworkCrownFormRow, BrimworkHatbandRow, BrimworkLiningRow, BrimworkSweatbandRow, BrimworkFeatherRow, BrimworkVeilRow, BrimworkStiffenerRow, BrimworkEdgeBindingRow } from "../src";

describe("brimwork rows", () => {
  it("BrimworkHeadBlockRow says Chosen or Not chosen", () => {
    const { rerender } = render(<BrimworkHeadBlockRow block="Block 57" chosen />);
    expect(screen.getByText("Block 57")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<BrimworkHeadBlockRow block="Block 59" chosen={false} />);
    expect(screen.getByText("Block 59")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("BrimworkFeltBodyRow says Soaked or Not soaked", () => {
    const { rerender } = render(<BrimworkFeltBodyRow felt="Rabbit felt hood" soaked />);
    expect(screen.getByText("Rabbit felt hood")).toBeInTheDocument();
    expect(screen.getByText("Soaked")).toBeInTheDocument();
    rerender(<BrimworkFeltBodyRow felt="Wool felt hood" soaked={false} />);
    expect(screen.getByText("Wool felt hood")).toBeInTheDocument();
    expect(screen.getByText("Not soaked")).toBeInTheDocument();
  });
  it("BrimworkBlockingRow says Blocked or Not blocked", () => {
    const { rerender } = render(<BrimworkBlockingRow hat="Fedora crown" blocked />);
    expect(screen.getByText("Fedora crown")).toBeInTheDocument();
    expect(screen.getByText("Blocked")).toBeInTheDocument();
    rerender(<BrimworkBlockingRow hat="Cloche crown" blocked={false} />);
    expect(screen.getByText("Cloche crown")).toBeInTheDocument();
    expect(screen.getByText("Not blocked")).toBeInTheDocument();
  });
  it("BrimworkBrimWireRow says Wired or Not wired", () => {
    const { rerender } = render(<BrimworkBrimWireRow wire="Wire 1 mm" wired />);
    expect(screen.getByText("Wire 1 mm")).toBeInTheDocument();
    expect(screen.getByText("Wired")).toBeInTheDocument();
    rerender(<BrimworkBrimWireRow wire="Wire 2 mm" wired={false} />);
    expect(screen.getByText("Wire 2 mm")).toBeInTheDocument();
    expect(screen.getByText("Not wired")).toBeInTheDocument();
  });
  it("BrimworkCrownFormRow says Shaped or Not shaped", () => {
    const { rerender } = render(<BrimworkCrownFormRow crown="Pinched crown" shaped />);
    expect(screen.getByText("Pinched crown")).toBeInTheDocument();
    expect(screen.getByText("Shaped")).toBeInTheDocument();
    rerender(<BrimworkCrownFormRow crown="Round crown" shaped={false} />);
    expect(screen.getByText("Round crown")).toBeInTheDocument();
    expect(screen.getByText("Not shaped")).toBeInTheDocument();
  });
  it("BrimworkHatbandRow says Attached or Not attached", () => {
    const { rerender } = render(<BrimworkHatbandRow band="Grosgrain band" attached />);
    expect(screen.getByText("Grosgrain band")).toBeInTheDocument();
    expect(screen.getByText("Attached")).toBeInTheDocument();
    rerender(<BrimworkHatbandRow band="Velvet band" attached={false} />);
    expect(screen.getByText("Velvet band")).toBeInTheDocument();
    expect(screen.getByText("Not attached")).toBeInTheDocument();
  });
  it("BrimworkLiningRow says Sewn or Not sewn", () => {
    const { rerender } = render(<BrimworkLiningRow lining="Silk lining" sewn />);
    expect(screen.getByText("Silk lining")).toBeInTheDocument();
    expect(screen.getByText("Sewn")).toBeInTheDocument();
    rerender(<BrimworkLiningRow lining="Cotton lining" sewn={false} />);
    expect(screen.getByText("Cotton lining")).toBeInTheDocument();
    expect(screen.getByText("Not sewn")).toBeInTheDocument();
  });
  it("BrimworkSweatbandRow says Fitted or Not fitted", () => {
    const { rerender } = render(<BrimworkSweatbandRow sweatband="Leather sweatband" fitted />);
    expect(screen.getByText("Leather sweatband")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<BrimworkSweatbandRow sweatband="Cotton sweatband" fitted={false} />);
    expect(screen.getByText("Cotton sweatband")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("BrimworkFeatherRow says Placed or Not placed", () => {
    const { rerender } = render(<BrimworkFeatherRow feather="Pheasant feather" placed />);
    expect(screen.getByText("Pheasant feather")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<BrimworkFeatherRow feather="Goose feather" placed={false} />);
    expect(screen.getByText("Goose feather")).toBeInTheDocument();
    expect(screen.getByText("Not placed")).toBeInTheDocument();
  });
  it("BrimworkVeilRow says Pinned or Not pinned", () => {
    const { rerender } = render(<BrimworkVeilRow veil="Birdcage veil" pinned />);
    expect(screen.getByText("Birdcage veil")).toBeInTheDocument();
    expect(screen.getByText("Pinned")).toBeInTheDocument();
    rerender(<BrimworkVeilRow veil="Tulle veil" pinned={false} />);
    expect(screen.getByText("Tulle veil")).toBeInTheDocument();
    expect(screen.getByText("Not pinned")).toBeInTheDocument();
  });
  it("BrimworkStiffenerRow says Applied or Not applied", () => {
    const { rerender } = render(<BrimworkStiffenerRow stiffener="Shellac coat" applied />);
    expect(screen.getByText("Shellac coat")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<BrimworkStiffenerRow stiffener="Gelatine coat" applied={false} />);
    expect(screen.getByText("Gelatine coat")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("BrimworkEdgeBindingRow says Bound or Not bound", () => {
    const { rerender } = render(<BrimworkEdgeBindingRow edge="Bias binding" bound />);
    expect(screen.getByText("Bias binding")).toBeInTheDocument();
    expect(screen.getByText("Bound")).toBeInTheDocument();
    rerender(<BrimworkEdgeBindingRow edge="Wired edge" bound={false} />);
    expect(screen.getByText("Wired edge")).toBeInTheDocument();
    expect(screen.getByText("Not bound")).toBeInTheDocument();
  });
});
