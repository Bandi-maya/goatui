import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { LacquerArtRow } from "../src/components/lacquer-art-row";
import { LacquerLengthRow } from "../src/components/lacquer-length-row";
import { LacquerExtensionRow } from "../src/components/lacquer-extension-row";
import { LacquerGritRow } from "../src/components/lacquer-grit-row";
import { LacquerCuticleRow } from "../src/components/lacquer-cuticle-row";
import { LacquerBuffRow } from "../src/components/lacquer-buff-row";
import { LacquerBaseCoatRow } from "../src/components/lacquer-base-coat-row";
import { LacquerSoakOffRow } from "../src/components/lacquer-soak-off-row";
import { LacquerMendRow } from "../src/components/lacquer-mend-row";
import { LacquerParaffinRow } from "../src/components/lacquer-paraffin-row";
import { LacquerSterileRow } from "../src/components/lacquer-sterile-row";
import { LacquerCapEdgeRow } from "../src/components/lacquer-cap-edge-row";

describe("beauty salon nail bar UI", () => {
  it("LacquerArtRow picks the tiny florals", () => {
    render(<LacquerArtRow />);
    fireEvent.click(screen.getByRole("button", { name: /tiny florals/i }));
    expect(screen.getByRole("status").textContent).toMatch(/people photograph/i);
  });

  it("LacquerLengthRow picks long", () => {
    render(<LacquerLengthRow />);
    fireEvent.click(screen.getByRole("button", { name: /long/i }));
    expect(screen.getByRole("status").textContent).toMatch(/keys become a technique/i);
  });

  it("LacquerExtensionRow picks the overlay", () => {
    render(<LacquerExtensionRow />);
    fireEvent.click(screen.getByRole("button", { name: /overlay/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no added length/i);
  });

  it("LacquerGritRow picks the 600 grit", () => {
    render(<LacquerGritRow />);
    fireEvent.click(screen.getByRole("button", { name: /600 grit/i }));
    expect(screen.getByRole("status").textContent).toMatch(/shine without polish/i);
  });

  it("LacquerCuticleRow marks the cuticles tidied", () => {
    render(<LacquerCuticleRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them tidied/i }));
    expect(screen.getByRole("status").textContent).toMatch(/oil sinking in/i);
  });

  it("LacquerBuffRow marks the nails buffed", () => {
    render(<LacquerBuffRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it buffed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/shines before any colour/i);
  });

  it("LacquerBaseCoatRow marks the base coat on", () => {
    render(<LacquerBaseCoatRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it on/i }));
    expect(screen.getByRole("status").textContent).toMatch(/clean on all ten/i);
  });

  it("LacquerSoakOffRow marks the old set soaked", () => {
    render(<LacquerSoakOffRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it soaked/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no scraping/i);
  });

  it("LacquerMendRow marks the nail mended", () => {
    render(<LacquerMendRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it mended/i }));
    expect(screen.getByRole("status").textContent).toMatch(/travels no further/i);
  });

  it("LacquerParaffinRow marks the hands dipped", () => {
    render(<LacquerParaffinRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it dipped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/peels away in one glove/i);
  });

  it("LacquerSterileRow marks the tools sterile", () => {
    render(<LacquerSterileRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them sterile/i }));
    expect(screen.getByRole("status").textContent).toMatch(/indicator dot turned/i);
  });

  it("LacquerCapEdgeRow marks the edges capped", () => {
    render(<LacquerCapEdgeRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it capped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/chips start later/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <LacquerArtRow />
        <LacquerLengthRow />
        <LacquerExtensionRow />
        <LacquerGritRow />
        <LacquerCuticleRow />
        <LacquerBuffRow />
        <LacquerBaseCoatRow />
        <LacquerSoakOffRow />
        <LacquerMendRow />
        <LacquerParaffinRow />
        <LacquerSterileRow />
        <LacquerCapEdgeRow />
      </>
    );
    expect(html).toContain("Nail art");
    expect(html).toContain("The length");
    expect(html).toContain("Extensions");
    expect(html).toContain("The grit");
    expect(html).toContain("Cuticles");
    expect(html).toContain("Buffing");
    expect(html).toContain("Base coat");
    expect(html).toContain("Soak-off");
    expect(html).toContain("The mend");
    expect(html).toContain("Paraffin dip");
    expect(html).toContain("The tools");
    expect(html).toContain("Capping the edge");
  });
});
