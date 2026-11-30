import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ActionSheet } from "../src/components/action-sheet";

describe("ActionSheet", () => {
  const actions = [{ id: "a", label: "Share" }, { id: "d", label: "Delete", destructive: true }];
  it("selects an action and closes", async () => {
    const onSelect = vi.fn();
    render(<ActionSheet title="Photo" actions={actions} onSelect={onSelect} trigger={<button>open</button>} />);
    await userEvent.click(screen.getByText("open"));
    await userEvent.click(screen.getByText("Delete"));
    expect(onSelect).toHaveBeenCalledWith(actions[1]);
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
  it("cancels", async () => {
    const onSelect = vi.fn();
    render(<ActionSheet title="Photo" actions={actions} onSelect={onSelect} defaultOpen />);
    await userEvent.click(screen.getByText("Cancel"));
    expect(onSelect).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
