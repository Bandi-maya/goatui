import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ReorderListItem, SwitchField, ToggleGroup, CheckboxTree, ErrorPage, ErrorState, Steps, ActivityFeed, List, ListItem, ReorderList } from "../src";

describe("SwitchField", () => {
  it("toggles from the label and links the description", async () => {
    const onCheckedChange = vi.fn();
    render(<SwitchField label="Email alerts" description="Weekly digest" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole("switch", { name: /Email alerts/ });
    expect(sw).toHaveAttribute("aria-describedby");
    await userEvent.click(screen.getByText("Email alerts"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(sw).toBeChecked();
  });
  it("respects disabled", async () => {
    render(<SwitchField label="Locked" disabled />);
    expect(screen.getByRole("switch")).toBeDisabled();
  });
});

describe("ToggleGroup", () => {
  const options = [{ value: "l", label: "Left" }, { value: "c", label: "Center" }, { value: "r", label: "Right", disabled: true }];
  it("single mode behaves as radios and can clear", async () => {
    const onValueChange = vi.fn();
    render(<ToggleGroup aria-label="Align" options={options} defaultValue="l" onValueChange={onValueChange} />);
    expect(screen.getByRole("radiogroup", { name: "Align" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Left" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: "Center" }));
    expect(onValueChange).toHaveBeenLastCalledWith("c");
    await userEvent.click(screen.getByRole("radio", { name: "Center" }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    expect(screen.getByRole("radio", { name: "Right" })).toBeDisabled();
  });
  it("multiple mode uses aria-pressed", async () => {
    const onValueChange = vi.fn();
    render(<ToggleGroup type="multiple" aria-label="Format" options={options} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Left" }));
    await userEvent.click(screen.getByRole("button", { name: "Center" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["l", "c"]);
    expect(screen.getByRole("button", { name: "Left" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Left" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["c"]);
  });
  it("is controlled", async () => {
    render(<ToggleGroup aria-label="a" options={options} value="c" />);
    await userEvent.click(screen.getByRole("radio", { name: "Left" }));
    expect(screen.getByRole("radio", { name: "Center" })).toBeChecked();
  });
});

describe("CheckboxTree", () => {
  const items = [{ value: "a", label: "A" }, { value: "b", label: "B" }, { value: "c", label: "C", disabled: true }];
  it("parent goes indeterminate, selects all and clears", async () => {
    const onValueChange = vi.fn();
    render(<CheckboxTree label="All" items={items} onValueChange={onValueChange} />);
    const parent = screen.getByRole("checkbox", { name: "All" }) as HTMLInputElement;
    await userEvent.click(screen.getByRole("checkbox", { name: "A" }));
    expect(parent.indeterminate).toBe(true);
    expect(parent).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(parent);
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    expect(parent.indeterminate).toBe(false);
    expect(parent).toBeChecked();
    await userEvent.click(parent);
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });
  it("keeps disabled checked items when toggling the parent", async () => {
    const onValueChange = vi.fn();
    render(<CheckboxTree label="All" items={items} defaultValue={["c"]} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("checkbox", { name: "All" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["c", "a", "b"]);
  });
});

describe("ErrorPage / ErrorState", () => {
  it("ErrorPage has an h1 that includes the code for screen readers", () => {
    render(<ErrorPage code="404" title="Page not found" description="Check the URL" actions={<a href="/">Home</a>} />);
    expect(screen.getByRole("heading", { level: 1, name: "404: Page not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
  });
  it("ErrorState retries with a loading state", async () => {
    let done!: () => void;
    const onRetry = vi.fn(() => new Promise<void>((r) => (done = r)));
    render(<ErrorState description="Could not load" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Something went wrong");
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
    done();
    await waitFor(() => expect(screen.getByRole("button")).not.toHaveAttribute("aria-busy", "true"));
  });
  it("ErrorState has no button without onRetry", () => {
    render(<ErrorState />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Steps", () => {
  const steps = [{ label: "Account" }, { label: "Plan", description: "Pick one" }, { label: "Pay" }];
  it("marks complete, current and upcoming", () => {
    render(<Steps steps={steps} current={1} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveAttribute("data-state", "complete");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[2]).toHaveAttribute("data-state", "upcoming");
    expect(screen.getByText("(complete)")).toBeInTheDocument();
  });
  it("supports vertical orientation", () => {
    const { container } = render(<Steps steps={steps} current={0} orientation="vertical" />);
    expect(container.firstChild).toHaveClass("flex-col");
  });
});

describe("ActivityFeed", () => {
  const events = [
    { id: "1", actor: "Asha Rao", action: "commented", at: "2026-11-27T09:00:00" },
    { id: "2", actor: "Sam Lee", action: "merged a PR", at: "2026-11-28T10:30:00", detail: "Fix tokens" },
    { id: "3", actor: "Kim Park", action: "opened an issue", at: "2026-11-28T08:00:00" },
  ];
  it("sorts newest first and groups by day", () => {
    render(<ActivityFeed events={events} locale="en-US" />);
    const names = screen.getAllByText(/Asha Rao|Sam Lee|Kim Park/, { selector: "span.font-medium" }).map((n) => n.textContent);
    expect(names).toEqual(["Sam Lee", "Kim Park", "Asha Rao"]);
    expect(screen.getByText(/Fri, Nov 27/)).toBeInTheDocument();
    expect(screen.getByText(/Sat, Nov 28/)).toBeInTheDocument();
    expect(screen.getByText("Fix tokens")).toBeInTheDocument();
  });
  it("shows empty text", () => {
    render(<ActivityFeed events={[]} emptyText="Nothing" />);
    expect(screen.getByText("Nothing")).toBeInTheDocument();
  });
});

describe("List", () => {
  it("renders static rows and selectable rows as buttons", async () => {
    const onSelect = vi.fn();
    render(
      <List>
        <ListItem title="Static" subtitle="No action" trailing="now" />
        <ListItem title="Pick me" onSelect={onSelect} selected />
        <ListItem title="Off" onSelect={onSelect} disabled />
      </List>
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getAllByRole("button")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: "Pick me" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Pick me" })).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Off" })).toBeDisabled();
  });
});

describe("ReorderList", () => {
  function Harness({ spy }: { spy: (ids: string[]) => void }) {
    const [items, setItems] = useState<ReorderListItem[]>([{ id: "a", label: "Alpha" }, { id: "b", label: "Beta" }, { id: "c", label: "Gamma" }]);
    return <ReorderList items={items} onReorder={(n) => { setItems(n); spy(n.map((i) => i.id)); }} />;
  }
  it("moves items and announces the new position; edges are disabled", async () => {
    const spy = vi.fn();
    render(<Harness spy={spy} />);
    expect(screen.getByRole("button", { name: "Move up: Alpha" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move down: Gamma" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Move down: Alpha" }));
    expect(spy).toHaveBeenLastCalledWith(["b", "a", "c"]);
    expect(screen.getByRole("status")).toHaveTextContent("Moved to position 2 of 3");
    await userEvent.click(screen.getByRole("button", { name: "Move up: Gamma" }));
    expect(spy).toHaveBeenLastCalledWith(["b", "c", "a"]);
  });
});
