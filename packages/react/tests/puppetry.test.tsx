import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { PuppetryMarionetteRow } from "../src/components/puppetry-marionette-row";
import { PuppetryPantoRow } from "../src/components/puppetry-panto-row";
import { PuppetryGooglyRow } from "../src/components/puppetry-googly-row";
import { PuppetryWigRow } from "../src/components/puppetry-wig-row";
import { PuppetryTrunkRow } from "../src/components/puppetry-trunk-row";
import { PuppetrySequinRow } from "../src/components/puppetry-sequin-row";
import { PuppetryFootlightRow } from "../src/components/puppetry-footlight-row";
import { PuppetryMothballRow } from "../src/components/puppetry-mothball-row";
import { PuppetryDowelRow } from "../src/components/puppetry-dowel-row";
import { PuppetryGreasepaintRow } from "../src/components/puppetry-greasepaint-row";
import { PuppetryRestringRow } from "../src/components/puppetry-restring-row";
import { PuppetryWhiskerRow } from "../src/components/puppetry-whisker-row";

describe("PuppetryMarionetteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryMarionetteRow />);
    fireEvent.click(screen.getByRole("button", { name: "The dragon one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the children roar back");
  });
});

describe("PuppetryPantoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryPantoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The beanstalk one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the giant puppet fills the stage");
  });
});

describe("PuppetryGooglyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryGooglyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The sleepy ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the owl wears them");
  });
});

describe("PuppetryWigRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryWigRow />);
    fireEvent.click(screen.getByRole("button", { name: "The wild one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it dreads a comb");
  });
});

describe("PuppetryTrunkRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryTrunkRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it packed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the trunk closes with room to spare");
  });
});

describe("PuppetrySequinRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetrySequinRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sorted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tin shines in tidy rows");
  });
});

describe("PuppetryFootlightRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryFootlightRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every lamp glows along the boards");
  });
});

describe("PuppetryMothballRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryMothballRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them renewed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the costumes rest easy till the next show");
  });
});

describe("PuppetryDowelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryDowelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them sanded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the dowels sit smooth in the jar");
  });
});

describe("PuppetryGreasepaintRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryGreasepaintRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them uncapped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sticks stand ready in a row");
  });
});

describe("PuppetryRestringRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryRestringRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it restrung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it stands tall on new strings");
  });
});

describe("PuppetryWhiskerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<PuppetryWhiskerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them reattached" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cat looks smug again");
  });
});

describe("PuppetryMarionetteRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<PuppetryMarionetteRow />)).toContain("The marionettes");
  });
});
