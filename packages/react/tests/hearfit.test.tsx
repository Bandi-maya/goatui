import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { HearfitDemoRow } from "../src/components/hearfit-demo-row";
import { HearfitSoundboxRow } from "../src/components/hearfit-soundbox-row";
import { HearfitTubingRow } from "../src/components/hearfit-tubing-row";
import { HearfitFolderRow } from "../src/components/hearfit-folder-row";
import { HearfitLoopRow } from "../src/components/hearfit-loop-row";
import { HearfitEarlightRow } from "../src/components/hearfit-earlight-row";
import { HearfitMirrorRow } from "../src/components/hearfit-mirror-row";
import { HearfitImpressionRow } from "../src/components/hearfit-impression-row";
import { HearfitStethosetRow } from "../src/components/hearfit-stethoset-row";
import { HearfitCabinetRow } from "../src/components/hearfit-cabinet-row";
import { HearfitGelRow } from "../src/components/hearfit-gel-row";
import { HearfitFootstoolRow } from "../src/components/hearfit-footstool-row";

describe("HearfitDemoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitDemoRow />);
    fireEvent.click(screen.getByRole("button", { name: "The rechargeable one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hands pick it.");
  });
});

describe("HearfitSoundboxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitSoundboxRow />);
    fireEvent.click(screen.getByRole("button", { name: "The speech track" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("consonants or nothing.");
  });
});

describe("HearfitTubingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitTubingRow />);
    fireEvent.click(screen.getByRole("button", { name: "The power tube" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("for the serious aids.");
  });
});

describe("HearfitFolderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitFolderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The quick sheet" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the essentials and the phone number.");
  });
});

describe("HearfitLoopRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitLoopRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the counter conversation works.");
  });
});

describe("HearfitEarlightRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitEarlightRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a proper look.");
  });
});

describe("HearfitMirrorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitMirrorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first lesson goes smoothly.");
  });
});

describe("HearfitImpressionRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitImpressionRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them boxed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lab van collects at five.");
  });
});

describe("HearfitStethosetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitStethosetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hung up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the next return gets a proper listen.");
  });
});

describe("HearfitCabinetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitCabinetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it locked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the stock sleeps safe.");
  });
});

describe("HearfitGelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitGelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sore ears get looked after.");
  });
});

describe("HearfitFootstoolRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<HearfitFootstoolRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it in place" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the next fitting sits comfortably.");
  });
});

describe("HearfitDemoRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<HearfitDemoRow />)).toContain("demo pair");
  });
});
