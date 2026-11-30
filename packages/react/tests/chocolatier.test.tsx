import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChocolatierDisplayCaseRow, ChocolatierBonbonTrayRow, ChocolatierChillCabinetRow, ChocolatierBoxFlatRow, ChocolatierScoopJarRow, ChocolatierHotChocolateUrnRow, ChocolatierMarshmallowJarRow, ChocolatierAllergenCardRow, ChocolatierPreorderBookRow, ChocolatierCounterScaleRow, ChocolatierCashTillRow, ChocolatierWindowShelfRow } from "../src";

describe("chocolatier rows", () => {
  it("ChocolatierDisplayCaseRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<ChocolatierDisplayCaseRow display="Case by the door" cleaned />);
    expect(screen.getByText("Case by the door")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<ChocolatierDisplayCaseRow display="Case by the window" cleaned={false} />);
    expect(screen.getByText("Case by the window")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("ChocolatierBonbonTrayRow says Filled or Empty", () => {
    const { rerender } = render(<ChocolatierBonbonTrayRow tray="Tray of sea salt bonbons" filled />);
    expect(screen.getByText("Tray of sea salt bonbons")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<ChocolatierBonbonTrayRow tray="Tray of hazelnut bonbons" filled={false} />);
    expect(screen.getByText("Tray of hazelnut bonbons")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("ChocolatierChillCabinetRow says Closed or Open", () => {
    const { rerender } = render(<ChocolatierChillCabinetRow cabinet="Cabinet at the back" closed />);
    expect(screen.getByText("Cabinet at the back")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<ChocolatierChillCabinetRow cabinet="Cabinet at the front" closed={false} />);
    expect(screen.getByText("Cabinet at the front")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("ChocolatierBoxFlatRow says Folded or Unfolded", () => {
    const { rerender } = render(<ChocolatierBoxFlatRow flats="Flats for the small box" folded />);
    expect(screen.getByText("Flats for the small box")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
    rerender(<ChocolatierBoxFlatRow flats="Flats for the large box" folded={false} />);
    expect(screen.getByText("Flats for the large box")).toBeInTheDocument();
    expect(screen.getByText("Unfolded")).toBeInTheDocument();
  });
  it("ChocolatierScoopJarRow says Topped up or Low", () => {
    const { rerender } = render(<ChocolatierScoopJarRow scoops="Jar of dark flakes" toppedUp />);
    expect(screen.getByText("Jar of dark flakes")).toBeInTheDocument();
    expect(screen.getByText("Topped up")).toBeInTheDocument();
    rerender(<ChocolatierScoopJarRow scoops="Jar of milk flakes" toppedUp={false} />);
    expect(screen.getByText("Jar of milk flakes")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("ChocolatierHotChocolateUrnRow says Hot or Cold", () => {
    const { rerender } = render(<ChocolatierHotChocolateUrnRow urn="Urn on the left" hot />);
    expect(screen.getByText("Urn on the left")).toBeInTheDocument();
    expect(screen.getByText("Hot")).toBeInTheDocument();
    rerender(<ChocolatierHotChocolateUrnRow urn="Urn on the right" hot={false} />);
    expect(screen.getByText("Urn on the right")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });
  it("ChocolatierMarshmallowJarRow says Sealed or Unsealed", () => {
    const { rerender } = render(<ChocolatierMarshmallowJarRow jar="Jar of pink marshmallows" sealed />);
    expect(screen.getByText("Jar of pink marshmallows")).toBeInTheDocument();
    expect(screen.getByText("Sealed")).toBeInTheDocument();
    rerender(<ChocolatierMarshmallowJarRow jar="Jar of white marshmallows" sealed={false} />);
    expect(screen.getByText("Jar of white marshmallows")).toBeInTheDocument();
    expect(screen.getByText("Unsealed")).toBeInTheDocument();
  });
  it("ChocolatierAllergenCardRow says Displayed or Not displayed", () => {
    const { rerender } = render(<ChocolatierAllergenCardRow card="Card on the counter" displayed />);
    expect(screen.getByText("Card on the counter")).toBeInTheDocument();
    expect(screen.getByText("Displayed")).toBeInTheDocument();
    rerender(<ChocolatierAllergenCardRow card="Card on the window" displayed={false} />);
    expect(screen.getByText("Card on the window")).toBeInTheDocument();
    expect(screen.getByText("Not displayed")).toBeInTheDocument();
  });
  it("ChocolatierPreorderBookRow says Checked or Not checked", () => {
    const { rerender } = render(<ChocolatierPreorderBookRow book="Book for Saturday" checked />);
    expect(screen.getByText("Book for Saturday")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<ChocolatierPreorderBookRow book="Book for Sunday" checked={false} />);
    expect(screen.getByText("Book for Sunday")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("ChocolatierCounterScaleRow says Zeroed or Not zeroed", () => {
    const { rerender } = render(<ChocolatierCounterScaleRow scale="Scale at the till" zeroed />);
    expect(screen.getByText("Scale at the till")).toBeInTheDocument();
    expect(screen.getByText("Zeroed")).toBeInTheDocument();
    rerender(<ChocolatierCounterScaleRow scale="Scale at the packing end" zeroed={false} />);
    expect(screen.getByText("Scale at the packing end")).toBeInTheDocument();
    expect(screen.getByText("Not zeroed")).toBeInTheDocument();
  });
  it("ChocolatierCashTillRow says Counted or Not counted", () => {
    const { rerender } = render(<ChocolatierCashTillRow till="Till one" counted />);
    expect(screen.getByText("Till one")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<ChocolatierCashTillRow till="Till two" counted={false} />);
    expect(screen.getByText("Till two")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("ChocolatierWindowShelfRow says Dusted or Not dusted", () => {
    const { rerender } = render(<ChocolatierWindowShelfRow shelf="Shelf of gift tins" dusted />);
    expect(screen.getByText("Shelf of gift tins")).toBeInTheDocument();
    expect(screen.getByText("Dusted")).toBeInTheDocument();
    rerender(<ChocolatierWindowShelfRow shelf="Shelf of seasonal eggs" dusted={false} />);
    expect(screen.getByText("Shelf of seasonal eggs")).toBeInTheDocument();
    expect(screen.getByText("Not dusted")).toBeInTheDocument();
  });
});
