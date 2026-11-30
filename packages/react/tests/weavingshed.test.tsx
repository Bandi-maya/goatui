import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { WeavingshedHeddleRow } from "../src/components/weavingshed-heddle-row";
import { WeavingshedPirnRow } from "../src/components/weavingshed-pirn-row";
import { WeavingshedTempleRow } from "../src/components/weavingshed-temple-row";
import { WeavingshedBeaterRow } from "../src/components/weavingshed-beater-row";
import { WeavingshedThrumsRow } from "../src/components/weavingshed-thrums-row";
import { WeavingshedSelvedgeRow } from "../src/components/weavingshed-selvedge-row";
import { WeavingshedRaddleRow } from "../src/components/weavingshed-raddle-row";
import { WeavingshedTreadlesRow } from "../src/components/weavingshed-treadles-row";
import { WeavingshedLammsRow } from "../src/components/weavingshed-lamms-row";
import { WeavingshedSleyRow } from "../src/components/weavingshed-sley-row";
import { WeavingshedTieupRow } from "../src/components/weavingshed-tieup-row";
import { WeavingshedPickGlassRow } from "../src/components/weavingshed-pickglass-row";

describe("WeavingshedHeddleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedHeddleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The string ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("kind to the clingy lots");
  });
});

describe("WeavingshedPirnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedPirnRow />);
    fireEvent.click(screen.getByRole("button", { name: "The half ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("they finish the short runs");
  });
});

describe("WeavingshedTempleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedTempleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The narrow one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tucks under the edge neat");
  });
});

describe("WeavingshedBeaterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedBeaterRow />);
    fireEvent.click(screen.getByRole("button", { name: "The light one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("quick hands for the fine lots");
  });
});

describe("WeavingshedThrumsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedThrumsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them saved" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rugs and parcels all winter");
  });
});

describe("WeavingshedSelvedgeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedSelvedgeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("flat and true");
  });
});

describe("WeavingshedRaddleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedRaddleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it spread" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("its own end");
  });
});

describe("WeavingshedTreadlesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedTreadlesRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("soft under the foot");
  });
});

describe("WeavingshedLammsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedLammsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them brushed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no fluff to drag");
  });
});

describe("WeavingshedSleyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedSleyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it trued" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("meets the fell square");
  });
});

describe("WeavingshedTieupRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedTieupRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it even" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("opens clean across the width");
  });
});

describe("WeavingshedPickGlassRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeavingshedPickGlassRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sharp through the glass");
  });
});

describe("WeavingshedHeddleRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<WeavingshedHeddleRow />)).toContain("The heddles");
  });
});
