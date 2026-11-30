import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { SingroomOpenerRow } from "../src/components/singroom-opener-row";
import { SingroomCloserRow } from "../src/components/singroom-closer-row";
import { SingroomDiceRow } from "../src/components/singroom-dice-row";
import { SingroomTempoRow } from "../src/components/singroom-tempo-row";
import { SingroomHazeRow } from "../src/components/singroom-haze-row";
import { SingroomTambourineRow } from "../src/components/singroom-tambourine-row";
import { SingroomFoamRow } from "../src/components/singroom-foam-row";
import { SingroomLozengeRow } from "../src/components/singroom-lozenge-row";
import { SingroomConfettiRow } from "../src/components/singroom-confetti-row";
import { SingroomCableRow } from "../src/components/singroom-cable-row";
import { SingroomEchoRow } from "../src/components/singroom-echo-row";
import { SingroomCurtainRow } from "../src/components/singroom-curtain-row";

describe("SingroomOpenerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomOpenerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Dancing Queen" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the Friday crowd sings the first line for you.");
  });
});

describe("SingroomCloserRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomCloserRow />);
    fireEvent.click(screen.getByRole("button", { name: "Piano Man" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the whole bar takes the harmonica parts.");
  });
});

describe("SingroomDiceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomDiceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Roll for chaos" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the whole binder in one cup; no refunds.");
  });
});

describe("SingroomTempoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomTempoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bangers" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the birthday lean; the tambourine comes out early.");
  });
});

describe("SingroomHazeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomHazeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Fluid full, puff clean; the beams have their canvas.");
  });
});

describe("SingroomTambourineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomTambourineRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Basket out; the first slow song already has backing.");
  });
});

describe("SingroomFoamRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomFoamRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fresh" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Six mics foamed; the first singer gets a clean one.");
  });
});

describe("SingroomLozengeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomLozengeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Jar full; the Mariah attempts are covered.");
  });
});

describe("SingroomConfettiRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomConfettiRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Test pop landed on stage; the button is armed.");
  });
});

describe("SingroomCableRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomCableRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them coiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Four spares coiled flat; no crackle in reserve.");
  });
});

describe("SingroomEchoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomEchoRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Dial at the room's mark; the first note sits right.");
  });
});

describe("SingroomCurtainRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<SingroomCurtainRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Curtain tied; the stage says come up from the doorway.");
  });
});

describe("Singroom batch SSR smoke", () => {
  it("every component renders its title through renderToStaticMarkup", () => {
    expect(renderToStaticMarkup(<SingroomOpenerRow />)).toContain("The opener");
    expect(renderToStaticMarkup(<SingroomCloserRow />)).toContain("The closer");
    expect(renderToStaticMarkup(<SingroomDiceRow />)).toContain("The song dice");
    expect(renderToStaticMarkup(<SingroomTempoRow />)).toContain("lean");
    expect(renderToStaticMarkup(<SingroomHazeRow />)).toContain("Haze machine");
    expect(renderToStaticMarkup(<SingroomTambourineRow />)).toContain("Tambourine basket");
    expect(renderToStaticMarkup(<SingroomFoamRow />)).toContain("Foam covers");
    expect(renderToStaticMarkup(<SingroomLozengeRow />)).toContain("Lozenge jar");
    expect(renderToStaticMarkup(<SingroomConfettiRow />)).toContain("Confetti cannon");
    expect(renderToStaticMarkup(<SingroomCableRow />)).toContain("Spare cables");
    expect(renderToStaticMarkup(<SingroomEchoRow />)).toContain("Echo dial");
    expect(renderToStaticMarkup(<SingroomCurtainRow />)).toContain("Stage curtain");
  });
});
