import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ZoogateFeedRow } from "../src/components/zoogate-feed-row";
import { ZoogateAudioRow } from "../src/components/zoogate-audio-row";
import { ZoogatePonchoRow } from "../src/components/zoogate-poncho-row";
import { ZoogateTalkRow } from "../src/components/zoogate-talk-row";
import { ZoogateBalloonRow } from "../src/components/zoogate-balloon-row";
import { ZoogateFacePaintRow } from "../src/components/zoogate-face-paint-row";
import { ZoogateCoolboxRow } from "../src/components/zoogate-coolbox-row";
import { ZoogateBellRow } from "../src/components/zoogate-bell-row";
import { ZoogateDonationRow } from "../src/components/zoogate-donation-row";
import { ZoogateBuntingRow } from "../src/components/zoogate-bunting-row";
import { ZoogateSandRow } from "../src/components/zoogate-sand-row";
import { ZoogateMascotRow } from "../src/components/zoogate-mascot-row";

describe("ZoogateFeedRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateFeedRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bird seed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the parrots queue up.");
  });
});

describe("ZoogateAudioRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateAudioRow />);
    fireEvent.click(screen.getByRole("button", { name: "The kids' commentary" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jokes are terrible and beloved.");
  });
});

describe("ZoogatePonchoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogatePonchoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The family pack" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bargain of a wet Tuesday.");
  });
});

describe("ZoogateTalkRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateTalkRow />);
    fireEvent.click(screen.getByRole("button", { name: "The penguin feed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("arrive early for the front row.");
  });
});

describe("ZoogateBalloonRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateBalloonRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("visible from the whole zoo.");
  });
});

describe("ZoogateFacePaintRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateFacePaintRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it opened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first tiger is already waiting.");
  });
});

describe("ZoogateCoolboxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateCoolboxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it restocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the afternoon rush is covered.");
  });
});

describe("ZoogateBellRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateBellRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the crowd is drifting towards the lemurs.");
  });
});

describe("ZoogateDonationRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateDonationRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the red pandas fund does well today.");
  });
});

describe("ZoogateBuntingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateBuntingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it strung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the gate looks like a party.");
  });
});

describe("ZoogateSandRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateSandRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it topped up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the paths stay safe.");
  });
});

describe("ZoogateMascotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ZoogateMascotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it aired" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("smells less like a gym bag.");
  });
});

describe("ZoogateFeedRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ZoogateFeedRow />)).toContain("feed bags");
  });
});
