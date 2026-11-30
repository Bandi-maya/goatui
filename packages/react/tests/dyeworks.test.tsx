import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { DyeworksMadderRow } from "../src/components/dyeworks-madder-row";
import { DyeworksMordantRow } from "../src/components/dyeworks-mordant-row";
import { DyeworksFastnessRow } from "../src/components/dyeworks-fastness-row";
import { DyeworksCisternRow } from "../src/components/dyeworks-cistern-row";
import { DyeworksFireboxRow } from "../src/components/dyeworks-firebox-row";
import { DyeworksCauldronRow } from "../src/components/dyeworks-cauldron-row";
import { DyeworksPaddleRow } from "../src/components/dyeworks-paddle-row";
import { DyeworksMangleRow } from "../src/components/dyeworks-mangle-row";
import { DyeworksSluiceRow } from "../src/components/dyeworks-sluice-row";
import { DyeworksGauntletRow } from "../src/components/dyeworks-gauntlet-row";
import { DyeworksTeaselRow } from "../src/components/dyeworks-teasel-row";
import { DyeworksSoapRow } from "../src/components/dyeworks-soap-row";

describe("DyeworksMadderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksMadderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The weld one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it cheers up the greyest cloth");
  });
});

describe("DyeworksMordantRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksMordantRow />);
    fireEvent.click(screen.getByRole("button", { name: "The tin one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it wakes the reds up");
  });
});

describe("DyeworksFastnessRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksFastnessRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wash one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("three hot washes, no mercy");
  });
});

describe("DyeworksCisternRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksCisternRow />);
    fireEvent.click(screen.getByRole("button", { name: "The spring one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("good for the final rinse");
  });
});

describe("DyeworksFireboxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksFireboxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it lit" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the kindling catches and the flue draws");
  });
});

describe("DyeworksCauldronRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksCauldronRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it skimmed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the liquor runs clear and bright");
  });
});

describe("DyeworksPaddleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksPaddleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them rinsed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the paddles stand clean in the rack");
  });
});

describe("DyeworksMangleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksMangleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it oiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rollers turn with one hand");
  });
});

describe("DyeworksSluiceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksSluiceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it open" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the channel runs clear to the brook");
  });
});

describe("DyeworksGauntletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksGauntletRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the gauntlets dry stiff by morning");
  });
});

describe("DyeworksTeaselRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksTeaselRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the box holds big to small in rows");
  });
});

describe("DyeworksSoapRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<DyeworksSoapRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it grated" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the flakes melt in moments");
  });
});

describe("DyeworksMadderRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<DyeworksMadderRow />)).toContain("The dyestuffs");
  });
});
