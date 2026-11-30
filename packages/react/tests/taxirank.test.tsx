import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TaxirankMapRow } from "../src/components/taxirank-map-row";
import { TaxirankCardsRow } from "../src/components/taxirank-cards-row";
import { TaxirankNewsRow } from "../src/components/taxirank-news-row";
import { TaxirankBiscuitRow } from "../src/components/taxirank-biscuit-row";
import { TaxirankKettleRow } from "../src/components/taxirank-kettle-row";
import { TaxirankCanopyRow } from "../src/components/taxirank-canopy-row";
import { TaxirankBroomRow } from "../src/components/taxirank-broom-row";
import { TaxirankTorchRow } from "../src/components/taxirank-torch-row";
import { TaxirankSqueegeeRow } from "../src/components/taxirank-squeegee-row";
import { TaxirankFuseRow } from "../src/components/taxirank-fuse-row";
import { TaxirankHiVisRow } from "../src/components/taxirank-hi-vis-row";
import { TaxirankFlyerRow } from "../src/components/taxirank-flyer-row";

describe("TaxirankMapRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankMapRow />);
    fireEvent.click(screen.getByRole("button", { name: "The airport runs" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the early flights are marked in pencil.");
  });
});

describe("TaxirankCardsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankCardsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The yellow cards" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the minibuses.");
  });
});

describe("TaxirankNewsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankNewsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The racing pages" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pencil is on the string.");
  });
});

describe("TaxirankBiscuitRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankBiscuitRow />);
    fireEvent.click(screen.getByRole("button", { name: "The shortbread" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("gone by the school run.");
  });
});

describe("TaxirankKettleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankKettleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it boiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the first round is brewing.");
  });
});

describe("TaxirankCanopyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankCanopyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rolled out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the queue stays dry.");
  });
});

describe("TaxirankBroomRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankBroomRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it swept" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the night rank starts clean.");
  });
});

describe("TaxirankTorchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankTorchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it charged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the evening checks are covered.");
  });
});

describe("TaxirankSqueegeeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankSqueegeeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hatch is all smiles.");
  });
});

describe("TaxirankFuseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankFuseRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("nothing trips mid-brew.");
  });
});

describe("TaxirankHiVisRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankHiVisRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the marshals are kitted.");
  });
});

describe("TaxirankFlyerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TaxirankFlyerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them tidied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the good ones are on top.");
  });
});

describe("TaxirankMapRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TaxirankMapRow />)).toContain("booth map");
  });
});
