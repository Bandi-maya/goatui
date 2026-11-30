import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UnderlineTabs } from "../src/components/underline-tabs";
import { PillTabs } from "../src/components/pill-tabs";
import { VerticalTabs } from "../src/components/vertical-tabs";
import { ScrollableTabs } from "../src/components/scrollable-tabs";
import { ClosableTabs } from "../src/components/closable-tabs";

const items = [
  { value: "a", label: "Alpha", content: <p>Panel A</p> },
  { value: "b", label: "Beta", content: <p>Panel B</p>, badge: 3 },
  { value: "c", label: "Gamma", content: <p>Panel C</p>, disabled: true },
  { value: "d", label: "Delta", content: <p>Panel D</p> },
];

describe.each([
  ["UnderlineTabs", UnderlineTabs],
  ["PillTabs", PillTabs],
  ["ScrollableTabs", ScrollableTabs],
] as const)("%s", (_n, Comp) => {
  it("shows the first panel, switches on click and reports the change", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<Comp items={items} onValueChange={fn} label="Demo" />);
    expect(screen.getByRole("tablist", { name: "Demo" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Panel A")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /Beta/ }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("Panel B")).toBeInTheDocument();
    expect(screen.queryByText("Panel A")).toBeNull();
  });
  it("moves with arrow keys, skips disabled tabs, supports Home and End", async () => {
    const user = userEvent.setup();
    render(<Comp items={items} />);
    screen.getByRole("tab", { name: /Alpha/ }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Delta/ })).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: /Delta/ })).toHaveFocus();
  });
  it("is controlled when value is given and links tab to panel", () => {
    render(<Comp items={items} value="d" />);
    const tab = screen.getByRole("tab", { name: /Delta/ });
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", tab.id);
    expect(tab).toHaveAttribute("aria-controls", screen.getByRole("tabpanel").id);
  });
  it("forwards ref and merges className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Comp ref={ref} items={items} className="custom" />);
    expect(ref.current).toHaveClass("custom");
  });
});

describe("UnderlineTabs extras", () => {
  it("renders badges and disabled tabs", () => {
    render(<UnderlineTabs items={items} />);
    expect(screen.getByRole("tab", { name: /Gamma/ })).toBeDisabled();
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveTextContent("3");
  });
});

describe("VerticalTabs", () => {
  it("uses vertical arrows and orientation", async () => {
    const user = userEvent.setup();
    render(<VerticalTabs items={items} />);
    expect(screen.getByRole("tablist")).toHaveAttribute("aria-orientation", "vertical");
    screen.getByRole("tab", { name: /Alpha/ }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Panel B")).toBeInTheDocument();
  });
});

describe("ClosableTabs", () => {
  function Harness({ onClose, onAdd }: { onClose?: (v: string) => void; onAdd?: () => void }) {
    const [list, setList] = React.useState(items.filter((i) => !i.disabled));
    return (
      <ClosableTabs
        items={list}
        onClose={(v) => (onClose?.(v), setList((l) => l.filter((i) => i.value !== v)))}
        onAdd={() => (onAdd?.(), setList((l) => [...l, { value: "n" + l.length, label: "New", content: <p>Fresh</p> }]))}
      />
    );
  }
  it("closes the active tab and selects its neighbour", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<Harness onClose={fn} />);
    await user.click(screen.getByLabelText("Close Alpha"));
    expect(fn).toHaveBeenCalledWith("a");
    expect(screen.queryByRole("tab", { name: "Alpha" })).toBeNull();
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
  });
  it("adds a tab and closes with the Delete key", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "New tab" }));
    expect(screen.getAllByRole("tab")).toHaveLength(4);
    screen.getByRole("tab", { name: "Beta" }).focus();
    await user.keyboard("{Delete}");
    expect(screen.queryByRole("tab", { name: "Beta" })).toBeNull();
  });
  it("shows an empty message when nothing is open", () => {
    render(<ClosableTabs items={[]} />);
    expect(screen.getByText("No tabs open.")).toBeInTheDocument();
  });
});
