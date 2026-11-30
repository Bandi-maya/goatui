import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { BraceslobbyElasticBagRow } from "../src/components/braceslobby-elastic-bag-row";
import { BraceslobbyPrizeBoxRow } from "../src/components/braceslobby-prize-box-row";
import { BraceslobbyCaseRow } from "../src/components/braceslobby-case-row";
import { BraceslobbyStrawRow } from "../src/components/braceslobby-straw-row";
import { BraceslobbyFlossRow } from "../src/components/braceslobby-floss-row";
import { BraceslobbyMouthguardRow } from "../src/components/braceslobby-mouthguard-row";
import { BraceslobbyLipBalmRow } from "../src/components/braceslobby-lip-balm-row";
import { BraceslobbyColouringRow } from "../src/components/braceslobby-colouring-row";
import { BraceslobbyChewiesRow } from "../src/components/braceslobby-chewies-row";
import { BraceslobbyFrameRow } from "../src/components/braceslobby-frame-row";
import { BraceslobbyCushionRow } from "../src/components/braceslobby-cushion-row";
import { BraceslobbyTeleRow } from "../src/components/braceslobby-tele-row";

describe("BraceslobbyElasticBagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyElasticBagRow />);
    fireEvent.click(screen.getByRole("button", { name: "The fox pack" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the favourite by a mile.");
  });
});

describe("BraceslobbyPrizeBoxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyPrizeBoxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Sticky hands" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the parents sigh and the kids cheer.");
  });
});

describe("BraceslobbyCaseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyCaseRow />);
    fireEvent.click(screen.getByRole("button", { name: "The see-through one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("you can see the retainer is home.");
  });
});

describe("BraceslobbyStrawRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyStrawRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wide ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no sucking contests.");
  });
});

describe("BraceslobbyFlossRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyFlossRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no new brace goes home empty-handed.");
  });
});

describe("BraceslobbyMouthguardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyMouthguardRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rugby kids are covered.");
  });
});

describe("BraceslobbyLipBalmRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyLipBalmRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the long fittings end softer.");
  });
});

describe("BraceslobbyColouringRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyColouringRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the siblings are sorted.");
  });
});

describe("BraceslobbyChewiesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyChewiesRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the aligners seat first time.");
  });
});

describe("BraceslobbyFrameRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyFrameRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it propped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first-day smiles are ready.");
  });
});

describe("BraceslobbyCushionRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyCushionRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them plumped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wait feels shorter.");
  });
});

describe("BraceslobbyTeleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<BraceslobbyTeleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the waiting room settles.");
  });
});

describe("BraceslobbyElasticBagRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<BraceslobbyElasticBagRow />)).toContain("elastic bags");
  });
});
