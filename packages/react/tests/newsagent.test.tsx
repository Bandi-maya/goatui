import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { NewsagentRoundRow } from "../src/components/newsagent-round-row";
import { NewsagentSpinnerRow } from "../src/components/newsagent-spinner-row";
import { NewsagentLotteryRow } from "../src/components/newsagent-lottery-row";
import { NewsagentToyRow } from "../src/components/newsagent-toy-row";
import { NewsagentBundlesRow } from "../src/components/newsagent-bundles-row";
import { NewsagentReturnsRow } from "../src/components/newsagent-returns-row";
import { NewsagentPosterRow } from "../src/components/newsagent-poster-row";
import { NewsagentShutterRow } from "../src/components/newsagent-shutter-row";
import { NewsagentLedgerRow } from "../src/components/newsagent-ledger-row";
import { NewsagentBagRow } from "../src/components/newsagent-bag-row";
import { NewsagentClipboardRow } from "../src/components/newsagent-clipboard-row";
import { NewsagentPennyRow } from "../src/components/newsagent-penny-row";

describe("NewsagentRoundRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentRoundRow />);
    fireEvent.click(screen.getByRole("button", { name: "The estate" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("eighty letterboxes before breakfast.");
  });
});

describe("NewsagentSpinnerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentSpinnerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The puzzle books" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the coach trips empty the pocket.");
  });
});

describe("NewsagentLotteryRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentLotteryRow />);
    fireEvent.click(screen.getByRole("button", { name: "The draw slips" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pencils wear down by Saturday.");
  });
});

describe("NewsagentToyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentToyRow />);
    fireEvent.click(screen.getByRole("button", { name: "The slime pots" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the school run clears the tray.");
  });
});

describe("NewsagentBundlesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentBundlesRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted in" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every bundle matches the delivery note.");
  });
});

describe("NewsagentReturnsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentReturnsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them bundled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the returns are tied for the morning van.");
  });
});

describe("NewsagentPosterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentPosterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them changed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the window shows this week's covers.");
  });
});

describe("NewsagentShutterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentShutterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rolled up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shop is open to the street.");
  });
});

describe("NewsagentLedgerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentLedgerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it ticked off" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every round account is square for the week.");
  });
});

describe("NewsagentBagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentBagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them packed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every bag is heavy on its peg.");
  });
});

describe("NewsagentClipboardRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentClipboardRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it signed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the driver is away to the next shop.");
  });
});

describe("NewsagentPennyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<NewsagentPennyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it refilled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tray is ready for the day's odd coppers.");
  });
});

describe("NewsagentRoundRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<NewsagentRoundRow />)).toContain("paper rounds");
  });
});
