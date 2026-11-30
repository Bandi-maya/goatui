import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BolttableBoltLocationRow, BolttableWidthCheckRow, BolttableFlawCheckRow, BolttableFoldRow, BolttableRemnantRow, BolttableNapDirectionRow, BolttablePrewashRow, BolttableInterfacingRow, BolttableThreadPickRow, BolttableZipRow, BolttableBaggingRow, BolttableTicketRow } from "../src";

describe("bolttable rows", () => {
  it("BolttableBoltLocationRow says Pulled or Not pulled", () => {
    const { rerender } = render(<BolttableBoltLocationRow bolt="Bolt 14, aisle 2" pulled />);
    expect(screen.getByText("Bolt 14, aisle 2")).toBeInTheDocument();
    expect(screen.getByText("Pulled")).toBeInTheDocument();
    rerender(<BolttableBoltLocationRow bolt="Bolt 22, aisle 5" pulled={false} />);
    expect(screen.getByText("Bolt 22, aisle 5")).toBeInTheDocument();
    expect(screen.getByText("Not pulled")).toBeInTheDocument();
  });
  it("BolttableWidthCheckRow says Measured or Not measured", () => {
    const { rerender } = render(<BolttableWidthCheckRow width="112 cm" measured />);
    expect(screen.getByText("112 cm")).toBeInTheDocument();
    expect(screen.getByText("Measured")).toBeInTheDocument();
    rerender(<BolttableWidthCheckRow width="150 cm" measured={false} />);
    expect(screen.getByText("150 cm")).toBeInTheDocument();
    expect(screen.getByText("Not measured")).toBeInTheDocument();
  });
  it("BolttableFlawCheckRow says Clear or Flawed", () => {
    const { rerender } = render(<BolttableFlawCheckRow fabric="Navy twill" clear />);
    expect(screen.getByText("Navy twill")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<BolttableFlawCheckRow fabric="Cream voile" clear={false} />);
    expect(screen.getByText("Cream voile")).toBeInTheDocument();
    expect(screen.getByText("Flawed")).toBeInTheDocument();
  });
  it("BolttableFoldRow says Folded or Not folded", () => {
    const { rerender } = render(<BolttableFoldRow fold="Half fold" folded />);
    expect(screen.getByText("Half fold")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
    rerender(<BolttableFoldRow fold="Quarter fold" folded={false} />);
    expect(screen.getByText("Quarter fold")).toBeInTheDocument();
    expect(screen.getByText("Not folded")).toBeInTheDocument();
  });
  it("BolttableRemnantRow says Tagged or Not tagged", () => {
    const { rerender } = render(<BolttableRemnantRow remnant="Remnant 60 cm" tagged />);
    expect(screen.getByText("Remnant 60 cm")).toBeInTheDocument();
    expect(screen.getByText("Tagged")).toBeInTheDocument();
    rerender(<BolttableRemnantRow remnant="Remnant 85 cm" tagged={false} />);
    expect(screen.getByText("Remnant 85 cm")).toBeInTheDocument();
    expect(screen.getByText("Not tagged")).toBeInTheDocument();
  });
  it("BolttableNapDirectionRow says Marked or Not marked", () => {
    const { rerender } = render(<BolttableNapDirectionRow nap="Velvet nap down" marked />);
    expect(screen.getByText("Velvet nap down")).toBeInTheDocument();
    expect(screen.getByText("Marked")).toBeInTheDocument();
    rerender(<BolttableNapDirectionRow nap="Corduroy nap up" marked={false} />);
    expect(screen.getByText("Corduroy nap up")).toBeInTheDocument();
    expect(screen.getByText("Not marked")).toBeInTheDocument();
  });
  it("BolttablePrewashRow says Washed or Not washed", () => {
    const { rerender } = render(<BolttablePrewashRow prewash="Linen 2 m" washed />);
    expect(screen.getByText("Linen 2 m")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<BolttablePrewashRow prewash="Cotton 3 m" washed={false} />);
    expect(screen.getByText("Cotton 3 m")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("BolttableInterfacingRow says Matched or Not matched", () => {
    const { rerender } = render(<BolttableInterfacingRow interfacing="Light fusible" matched />);
    expect(screen.getByText("Light fusible")).toBeInTheDocument();
    expect(screen.getByText("Matched")).toBeInTheDocument();
    rerender(<BolttableInterfacingRow interfacing="Heavy sew-in" matched={false} />);
    expect(screen.getByText("Heavy sew-in")).toBeInTheDocument();
    expect(screen.getByText("Not matched")).toBeInTheDocument();
  });
  it("BolttableThreadPickRow says Picked or Not picked", () => {
    const { rerender } = render(<BolttableThreadPickRow thread="Navy 40 wt" picked />);
    expect(screen.getByText("Navy 40 wt")).toBeInTheDocument();
    expect(screen.getByText("Picked")).toBeInTheDocument();
    rerender(<BolttableThreadPickRow thread="Cream 50 wt" picked={false} />);
    expect(screen.getByText("Cream 50 wt")).toBeInTheDocument();
    expect(screen.getByText("Not picked")).toBeInTheDocument();
  });
  it("BolttableZipRow says Chosen or Not chosen", () => {
    const { rerender } = render(<BolttableZipRow zip="Zip 18 cm" chosen />);
    expect(screen.getByText("Zip 18 cm")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<BolttableZipRow zip="Zip 56 cm" chosen={false} />);
    expect(screen.getByText("Zip 56 cm")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("BolttableBaggingRow says Bagged or Not bagged", () => {
    const { rerender } = render(<BolttableBaggingRow bag="Bag 1" bagged />);
    expect(screen.getByText("Bag 1")).toBeInTheDocument();
    expect(screen.getByText("Bagged")).toBeInTheDocument();
    rerender(<BolttableBaggingRow bag="Bag 2" bagged={false} />);
    expect(screen.getByText("Bag 2")).toBeInTheDocument();
    expect(screen.getByText("Not bagged")).toBeInTheDocument();
  });
  it("BolttableTicketRow says Stapled or Not stapled", () => {
    const { rerender } = render(<BolttableTicketRow ticket="Ticket 301" stapled />);
    expect(screen.getByText("Ticket 301")).toBeInTheDocument();
    expect(screen.getByText("Stapled")).toBeInTheDocument();
    rerender(<BolttableTicketRow ticket="Ticket 302" stapled={false} />);
    expect(screen.getByText("Ticket 302")).toBeInTheDocument();
    expect(screen.getByText("Not stapled")).toBeInTheDocument();
  });
});
