import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ChimneysweepFlueRow } from "../src/components/chimneysweep-flue-row";
import { ChimneysweepCowlRow } from "../src/components/chimneysweep-cowl-row";
import { ChimneysweepDustsheetRow } from "../src/components/chimneysweep-dustsheet-row";
import { ChimneysweepLuckyRow } from "../src/components/chimneysweep-lucky-row";
import { ChimneysweepPelletRow } from "../src/components/chimneysweep-pellet-row";
import { ChimneysweepNestRow } from "../src/components/chimneysweep-nest-row";
import { ChimneysweepSootRow } from "../src/components/chimneysweep-soot-row";
import { ChimneysweepHearthRow } from "../src/components/chimneysweep-hearth-row";
import { ChimneysweepGoggleRow } from "../src/components/chimneysweep-goggle-row";
import { ChimneysweepGasketRow } from "../src/components/chimneysweep-gasket-row";
import { ChimneysweepOverallsRow } from "../src/components/chimneysweep-overalls-row";
import { ChimneysweepScuttleRow } from "../src/components/chimneysweep-scuttle-row";

describe("ChimneysweepFlueRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepFlueRow />);
    fireEvent.click(screen.getByRole("button", { name: "The brick ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("they take the full-size brush.");
  });
});

describe("ChimneysweepCowlRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepCowlRow />);
    fireEvent.click(screen.getByRole("button", { name: "The anti-downdraught" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the chimneys that puff back.");
  });
});

describe("ChimneysweepDustsheetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepDustsheetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The paper ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the really sooty flues.");
  });
});

describe("ChimneysweepLuckyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepLuckyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The big hotel" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the doorman always wants a selfie.");
  });
});

describe("ChimneysweepPelletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepPelletRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it popped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the smoke pulled straight up the flue.");
  });
});

describe("ChimneysweepNestRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepNestRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it shifted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the flue is clear for the brush.");
  });
});

describe("ChimneysweepSootRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepSootRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sealed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("not a speck escapes on the run.");
  });
});

describe("ChimneysweepHearthRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepHearthRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it laid" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("one match would do the trick.");
  });
});

describe("ChimneysweepGoggleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepGoggleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them clear" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the next sweep sees the whole flue.");
  });
});

describe("ChimneysweepGasketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepGasketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it replaced" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the stove door shuts snug.");
  });
});

describe("ChimneysweepOverallsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepOverallsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them shaken out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tomorrow starts clean-ish.");
  });
});

describe("ChimneysweepScuttleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ChimneysweepScuttleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it filled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hearth will not go hungry today.");
  });
});

describe("ChimneysweepFlueRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ChimneysweepFlueRow />)).toContain("The flues");
  });
});
