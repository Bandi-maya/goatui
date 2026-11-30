import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BandstandMusicStandRow, BandstandScoreFolderRow, BandstandDrumKitRow, BandstandSpeakerStackRow, BandstandMicLeadRow, BandstandDeckchairRow, BandstandRainCoverRow, BandstandProgrammeBoardRow, BandstandCollectionTinRow, BandstandHutKeyRow, BandstandFloodLampRow, BandstandMetronomeRow } from "../src";

describe("bandstand rows", () => {
  it("BandstandMusicStandRow says Set up or Folded", () => {
    const { rerender } = render(<BandstandMusicStandRow stand="Stand at the front" setUp />);
    expect(screen.getByText("Stand at the front")).toBeInTheDocument();
    expect(screen.getByText("Set up")).toBeInTheDocument();
    rerender(<BandstandMusicStandRow stand="Stand at the back" setUp={false} />);
    expect(screen.getByText("Stand at the back")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
  });
  it("BandstandScoreFolderRow says Collated or Loose", () => {
    const { rerender } = render(<BandstandScoreFolderRow folder="Folder of march scores" collated />);
    expect(screen.getByText("Folder of march scores")).toBeInTheDocument();
    expect(screen.getByText("Collated")).toBeInTheDocument();
    rerender(<BandstandScoreFolderRow folder="Folder of waltz scores" collated={false} />);
    expect(screen.getByText("Folder of waltz scores")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("BandstandDrumKitRow says Assembled or Packed", () => {
    const { rerender } = render(<BandstandDrumKitRow kit="Kit on the left" assembled />);
    expect(screen.getByText("Kit on the left")).toBeInTheDocument();
    expect(screen.getByText("Assembled")).toBeInTheDocument();
    rerender(<BandstandDrumKitRow kit="Kit on the right" assembled={false} />);
    expect(screen.getByText("Kit on the right")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
  });
  it("BandstandSpeakerStackRow says Powered or Unpowered", () => {
    const { rerender } = render(<BandstandSpeakerStackRow stack="Stack at stage left" powered />);
    expect(screen.getByText("Stack at stage left")).toBeInTheDocument();
    expect(screen.getByText("Powered")).toBeInTheDocument();
    rerender(<BandstandSpeakerStackRow stack="Stack at stage right" powered={false} />);
    expect(screen.getByText("Stack at stage right")).toBeInTheDocument();
    expect(screen.getByText("Unpowered")).toBeInTheDocument();
  });
  it("BandstandMicLeadRow says Coiled or Tangled", () => {
    const { rerender } = render(<BandstandMicLeadRow lead="Lead for the vocal mic" coiled />);
    expect(screen.getByText("Lead for the vocal mic")).toBeInTheDocument();
    expect(screen.getByText("Coiled")).toBeInTheDocument();
    rerender(<BandstandMicLeadRow lead="Lead for the horn mic" coiled={false} />);
    expect(screen.getByText("Lead for the horn mic")).toBeInTheDocument();
    expect(screen.getByText("Tangled")).toBeInTheDocument();
  });
  it("BandstandDeckchairRow says Opened or Folded", () => {
    const { rerender } = render(<BandstandDeckchairRow deckchairs="Deckchairs on the lawn" opened />);
    expect(screen.getByText("Deckchairs on the lawn")).toBeInTheDocument();
    expect(screen.getByText("Opened")).toBeInTheDocument();
    rerender(<BandstandDeckchairRow deckchairs="Deckchairs by the path" opened={false} />);
    expect(screen.getByText("Deckchairs by the path")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
  });
  it("BandstandRainCoverRow says Fitted or Removed", () => {
    const { rerender } = render(<BandstandRainCoverRow cover="Cover over the drums" fitted />);
    expect(screen.getByText("Cover over the drums")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<BandstandRainCoverRow cover="Cover over the keyboard" fitted={false} />);
    expect(screen.getByText("Cover over the keyboard")).toBeInTheDocument();
    expect(screen.getByText("Removed")).toBeInTheDocument();
  });
  it("BandstandProgrammeBoardRow says Chalked or Wiped", () => {
    const { rerender } = render(<BandstandProgrammeBoardRow board="Board for the Sunday set" chalked />);
    expect(screen.getByText("Board for the Sunday set")).toBeInTheDocument();
    expect(screen.getByText("Chalked")).toBeInTheDocument();
    rerender(<BandstandProgrammeBoardRow board="Board for the evening set" chalked={false} />);
    expect(screen.getByText("Board for the evening set")).toBeInTheDocument();
    expect(screen.getByText("Wiped")).toBeInTheDocument();
  });
  it("BandstandCollectionTinRow says Sealed or Open", () => {
    const { rerender } = render(<BandstandCollectionTinRow tin="Tin by the steps" sealed />);
    expect(screen.getByText("Tin by the steps")).toBeInTheDocument();
    expect(screen.getByText("Sealed")).toBeInTheDocument();
    rerender(<BandstandCollectionTinRow tin="Tin by the gate" sealed={false} />);
    expect(screen.getByText("Tin by the gate")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("BandstandHutKeyRow says Signed out or Returned", () => {
    const { rerender } = render(<BandstandHutKeyRow hutKey="Key to the side door" signedOut />);
    expect(screen.getByText("Key to the side door")).toBeInTheDocument();
    expect(screen.getByText("Signed out")).toBeInTheDocument();
    rerender(<BandstandHutKeyRow hutKey="Key to the store room" signedOut={false} />);
    expect(screen.getByText("Key to the store room")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
  });
  it("BandstandFloodLampRow says Switched on or Switched off", () => {
    const { rerender } = render(<BandstandFloodLampRow lamp="Lamp above the stage" switchedOn />);
    expect(screen.getByText("Lamp above the stage")).toBeInTheDocument();
    expect(screen.getByText("Switched on")).toBeInTheDocument();
    rerender(<BandstandFloodLampRow lamp="Lamp above the steps" switchedOn={false} />);
    expect(screen.getByText("Lamp above the steps")).toBeInTheDocument();
    expect(screen.getByText("Switched off")).toBeInTheDocument();
  });
  it("BandstandMetronomeRow says Wound or Run down", () => {
    const { rerender } = render(<BandstandMetronomeRow metronome="Metronome on the piano" wound />);
    expect(screen.getByText("Metronome on the piano")).toBeInTheDocument();
    expect(screen.getByText("Wound")).toBeInTheDocument();
    rerender(<BandstandMetronomeRow metronome="Metronome on the shelf" wound={false} />);
    expect(screen.getByText("Metronome on the shelf")).toBeInTheDocument();
    expect(screen.getByText("Run down")).toBeInTheDocument();
  });
});
