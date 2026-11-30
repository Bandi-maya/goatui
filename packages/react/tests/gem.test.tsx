import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GemStoneSettingRow, GemClaspRow, GemRingResizeRow, GemSolderJointRow, GemPolishRow, GemHallmarkRow, GemValuationRow, GemChainLengthRow, GemBatteryFitRow, GemCleaningRow, GemPhotoRecordRow, GemCollectionTagRow } from "../src";

describe("gem rows", () => {
  it("GemStoneSettingRow says Secure or Loose", () => {
    const { rerender } = render(<GemStoneSettingRow stone="Round diamond" secure />);
    expect(screen.getByText("Round diamond")).toBeInTheDocument();
    expect(screen.getByText("Secure")).toBeInTheDocument();
    rerender(<GemStoneSettingRow stone="Oval sapphire" secure={false} />);
    expect(screen.getByText("Oval sapphire")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("GemClaspRow says Repaired or Not repaired", () => {
    const { rerender } = render(<GemClaspRow clasp="Lobster clasp" repaired />);
    expect(screen.getByText("Lobster clasp")).toBeInTheDocument();
    expect(screen.getByText("Repaired")).toBeInTheDocument();
    rerender(<GemClaspRow clasp="Box clasp" repaired={false} />);
    expect(screen.getByText("Box clasp")).toBeInTheDocument();
    expect(screen.getByText("Not repaired")).toBeInTheDocument();
  });
  it("GemRingResizeRow says Resized or Not resized", () => {
    const { rerender } = render(<GemRingResizeRow size="Size N to P" resized />);
    expect(screen.getByText("Size N to P")).toBeInTheDocument();
    expect(screen.getByText("Resized")).toBeInTheDocument();
    rerender(<GemRingResizeRow size="Size K to L" resized={false} />);
    expect(screen.getByText("Size K to L")).toBeInTheDocument();
    expect(screen.getByText("Not resized")).toBeInTheDocument();
  });
  it("GemSolderJointRow says Joined or Not joined", () => {
    const { rerender } = render(<GemSolderJointRow joint="Shank, top" joined />);
    expect(screen.getByText("Shank, top")).toBeInTheDocument();
    expect(screen.getByText("Joined")).toBeInTheDocument();
    rerender(<GemSolderJointRow joint="Shank, bottom" joined={false} />);
    expect(screen.getByText("Shank, bottom")).toBeInTheDocument();
    expect(screen.getByText("Not joined")).toBeInTheDocument();
  });
  it("GemPolishRow says Polished or Not polished", () => {
    const { rerender } = render(<GemPolishRow finish="High shine" polished />);
    expect(screen.getByText("High shine")).toBeInTheDocument();
    expect(screen.getByText("Polished")).toBeInTheDocument();
    rerender(<GemPolishRow finish="Satin" polished={false} />);
    expect(screen.getByText("Satin")).toBeInTheDocument();
    expect(screen.getByText("Not polished")).toBeInTheDocument();
  });
  it("GemHallmarkRow says Hallmarked or Not hallmarked", () => {
    const { rerender } = render(<GemHallmarkRow mark="9 ct gold" hallmarked />);
    expect(screen.getByText("9 ct gold")).toBeInTheDocument();
    expect(screen.getByText("Hallmarked")).toBeInTheDocument();
    rerender(<GemHallmarkRow mark="925 silver" hallmarked={false} />);
    expect(screen.getByText("925 silver")).toBeInTheDocument();
    expect(screen.getByText("Not hallmarked")).toBeInTheDocument();
  });
  it("GemValuationRow says Valued or Not valued", () => {
    const { rerender } = render(<GemValuationRow item="Pearl necklace" valued />);
    expect(screen.getByText("Pearl necklace")).toBeInTheDocument();
    expect(screen.getByText("Valued")).toBeInTheDocument();
    rerender(<GemValuationRow item="Signet ring" valued={false} />);
    expect(screen.getByText("Signet ring")).toBeInTheDocument();
    expect(screen.getByText("Not valued")).toBeInTheDocument();
  });
  it("GemChainLengthRow says Measured or Not measured", () => {
    const { rerender } = render(<GemChainLengthRow length="45 cm" measured />);
    expect(screen.getByText("45 cm")).toBeInTheDocument();
    expect(screen.getByText("Measured")).toBeInTheDocument();
    rerender(<GemChainLengthRow length="50 cm" measured={false} />);
    expect(screen.getByText("50 cm")).toBeInTheDocument();
    expect(screen.getByText("Not measured")).toBeInTheDocument();
  });
  it("GemBatteryFitRow says Fitted or Not fitted", () => {
    const { rerender } = render(<GemBatteryFitRow watch="Steel quartz watch" fitted />);
    expect(screen.getByText("Steel quartz watch")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<GemBatteryFitRow watch="Dress watch" fitted={false} />);
    expect(screen.getByText("Dress watch")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("GemCleaningRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<GemCleaningRow method="Ultrasonic" cleaned />);
    expect(screen.getByText("Ultrasonic")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<GemCleaningRow method="Steam" cleaned={false} />);
    expect(screen.getByText("Steam")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("GemPhotoRecordRow says Photographed or Not photographed", () => {
    const { rerender } = render(<GemPhotoRecordRow item="Opal pendant" photographed />);
    expect(screen.getByText("Opal pendant")).toBeInTheDocument();
    expect(screen.getByText("Photographed")).toBeInTheDocument();
    rerender(<GemPhotoRecordRow item="Gold bangle" photographed={false} />);
    expect(screen.getByText("Gold bangle")).toBeInTheDocument();
    expect(screen.getByText("Not photographed")).toBeInTheDocument();
  });
  it("GemCollectionTagRow says Tagged or Not tagged", () => {
    const { rerender } = render(<GemCollectionTagRow tag="Tag G-0412" tagged />);
    expect(screen.getByText("Tag G-0412")).toBeInTheDocument();
    expect(screen.getByText("Tagged")).toBeInTheDocument();
    rerender(<GemCollectionTagRow tag="Tag G-0413" tagged={false} />);
    expect(screen.getByText("Tag G-0413")).toBeInTheDocument();
    expect(screen.getByText("Not tagged")).toBeInTheDocument();
  });
});
