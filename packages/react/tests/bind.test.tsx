import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { BindSignatureFoldRow } from "../src/components/bind-signature-fold-row";
import { BindPaperGrainRow } from "../src/components/bind-paper-grain-row";
import { BindKettleStitchRow } from "../src/components/bind-kettle-stitch-row";
import { BindBookClothRow } from "../src/components/bind-book-cloth-row";
import { BindEndpaperRow } from "../src/components/bind-endpaper-row";
import { BindGlueRow } from "../src/components/bind-glue-row";
import { BindSpineRoundRow } from "../src/components/bind-spine-round-row";
import { BindPressOvernightRow } from "../src/components/bind-press-overnight-row";
import { BindHeadbandRow } from "../src/components/bind-headband-row";
import { BindEdgeGildingRow } from "../src/components/bind-edge-gilding-row";
import { BindGoldToolingRow } from "../src/components/bind-gold-tooling-row";
import { BindCasingInRow } from "../src/components/bind-casing-in-row";

describe("bookbinding workshop UI", () => {
  it("BindSignatureFoldRow marks the sections folded", () => {
    render(<BindSignatureFoldRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them folded/i }));
    expect(screen.getByRole("status").textContent).toMatch(/the pile sits square/i);
  });

  it("BindPaperGrainRow picks short grain", () => {
    render(<BindPaperGrainRow />);
    fireEvent.click(screen.getByRole("button", { name: "Short grain" }));
    expect(screen.getByRole("status").textContent).toMatch(/spring shut/i);
  });

  it("BindKettleStitchRow picks the French link", () => {
    render(<BindKettleStitchRow />);
    fireEvent.click(screen.getByRole("button", { name: /french link/i }));
    expect(screen.getByRole("status").textContent).toMatch(/herringbone/i);
  });

  it("BindBookClothRow picks buckram", () => {
    render(<BindBookClothRow />);
    fireEvent.click(screen.getByRole("button", { name: /buckram/i }));
    expect(screen.getByRole("status").textContent).toMatch(/workhorse/i);
  });

  it("BindEndpaperRow picks the old map", () => {
    render(<BindEndpaperRow />);
    fireEvent.click(screen.getByRole("button", { name: /old map/i }));
    expect(screen.getByRole("status").textContent).toMatch(/county map from 1898/i);
  });

  it("BindGlueRow picks wheat paste", () => {
    render(<BindGlueRow />);
    fireEvent.click(screen.getByRole("button", { name: /wheat paste/i }));
    expect(screen.getByRole("status").textContent).toMatch(/conservator/i);
  });

  it("BindSpineRoundRow marks the spine rounded", () => {
    render(<BindSpineRoundRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it rounded/i }));
    expect(screen.getByRole("status").textContent).toMatch(/boards will sit true/i);
  });

  it("BindPressOvernightRow marks it pressed", () => {
    render(<BindPressOvernightRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it pressed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/hold no ripple/i);
  });

  it("BindHeadbandRow picks plain cotton", () => {
    render(<BindHeadbandRow />);
    fireEvent.click(screen.getByRole("button", { name: /plain cotton/i }));
    expect(screen.getByRole("status").textContent).toMatch(/reading copies/i);
  });

  it("BindEdgeGildingRow picks deckled edges", () => {
    render(<BindEdgeGildingRow />);
    fireEvent.click(screen.getByRole("button", { name: /deckled/i }));
    expect(screen.getByRole("status").textContent).toMatch(/torn edge/i);
  });

  it("BindGoldToolingRow marks the title tooled", () => {
    render(<BindGoldToolingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it tooled/i }));
    expect(screen.getByRole("status").textContent).toMatch(/sits bright in the cloth/i);
  });

  it("BindCasingInRow marks it cased", () => {
    render(<BindCasingInRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it cased/i }));
    expect(screen.getByRole("status").textContent).toMatch(/opens square/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <BindSignatureFoldRow />
        <BindPaperGrainRow />
        <BindKettleStitchRow />
        <BindBookClothRow />
        <BindEndpaperRow />
        <BindGlueRow />
        <BindSpineRoundRow />
        <BindPressOvernightRow />
        <BindHeadbandRow />
        <BindEdgeGildingRow />
        <BindGoldToolingRow />
        <BindCasingInRow />
      </>
    );
    expect(html).toContain("Folding sections");
    expect(html).toContain("Paper grain");
    expect(html).toContain("The sewing");
    expect(html).toContain("Book cloth");
    expect(html).toContain("Endpapers");
    expect(html).toContain("The adhesive");
    expect(html).toContain("Rounding");
    expect(html).toContain("The press");
    expect(html).toContain("Headbands");
    expect(html).toContain("The edges");
    expect(html).toContain("Gold tooling");
    expect(html).toContain("Casing in");
  });
});
